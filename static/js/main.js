document.addEventListener('DOMContentLoaded', () => {
    // 1. Synchronize Slider Inputs & Value Displays
    const sliders = [
        { inputId: 'study_hours', displayId: 'study_hours_val', suffix: ' hrs' },
        { inputId: 'attendance', displayId: 'attendance_val', suffix: '%' },
        { inputId: 'prev_score', displayId: 'prev_score_val', suffix: '%' },
        { inputId: 'sleep_hours', displayId: 'sleep_hours_val', suffix: ' hrs' }
    ];

    sliders.forEach(item => {
        const inputElem = document.getElementById(item.inputId);
        const displayElem = document.getElementById(item.displayId);

        if (inputElem && displayElem) {
            inputElem.addEventListener('input', () => {
                displayElem.textContent = inputElem.value + item.suffix;
            });
        }
    });

    // 2. Handle Form Submission for Prediction
    const predictionForm = document.getElementById('predictionForm');
    const predictBtn = document.getElementById('predictBtn');

    if (predictionForm) {
        predictionForm.addEventListener('submit', async (e) => {
            e.preventDefault();
            
            // Set loading state
            predictBtn.disabled = true;
            predictBtn.innerHTML = `<i class="fa-solid fa-spinner fa-spin"></i> Calculating Prediction...`;

            const payload = {
                study_hours: parseFloat(document.getElementById('study_hours').value),
                attendance: parseFloat(document.getElementById('attendance').value),
                prev_score: parseFloat(document.getElementById('prev_score').value),
                sleep_hours: parseFloat(document.getElementById('sleep_hours').value),
                tutoring_sessions: parseInt(document.getElementById('tutoring_sessions').value),
                extracurricular: parseInt(document.getElementById('extracurricular').value)
            };

            try {
                const response = await fetch('/api/predict', {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify(payload)
                });

                const result = await response.json();

                if (response.ok) {
                    updatePredictionUI(result);
                } else {
                    alert('Prediction Error: ' + (result.error || 'Unable to make prediction.'));
                }
            } catch (err) {
                console.error('Fetch error:', err);
                alert('Network Error: Could not communicate with server backend.');
            } finally {
                predictBtn.disabled = false;
                predictBtn.innerHTML = `<i class="fa-solid fa-wand-magic-sparkles"></i> Predict Student Performance`;
            }
        });
    }

    // 3. Update Prediction Results UI
    function updatePredictionUI(data) {
        const scoreElem = document.getElementById('predictedScore');
        const gaugeElem = document.getElementById('scoreGauge');
        const gradeBadge = document.getElementById('gradeBadge');
        const gradeLabel = document.getElementById('gradeLabel');
        const riskBadge = document.getElementById('riskBadge');
        const recommendationsList = document.getElementById('recommendationsList');

        // Animate Score Counter
        const targetScore = data.predicted_score;
        scoreElem.textContent = targetScore;

        // Radial Gauge Percentage
        if (gaugeElem) {
            gaugeElem.style.setProperty('--percentage', `${targetScore}%`);
        }

        // Grade Badge
        if (gradeBadge) {
            gradeBadge.textContent = `Grade ${data.grade}`;
        }
        if (gradeLabel) {
            gradeLabel.textContent = data.grade_label;
        }

        // Risk Level
        if (riskBadge) {
            riskBadge.textContent = `${data.risk_level} Risk`;
            riskBadge.style.backgroundColor = `${data.risk_color}25`;
            riskBadge.style.color = data.risk_color;
            riskBadge.style.border = `1px solid ${data.risk_color}60`;
        }

        // Recommendations List
        if (recommendationsList && data.recommendations) {
            recommendationsList.innerHTML = data.recommendations.map(rec => 
                `<li><i class="fa-solid fa-angle-right"></i> ${rec}</li>`
            ).join('');
        }
    }

    // 4. Fetch & Render Analytics Charts
    loadAnalytics();
});

let importanceChartInstance = null;
let distributionChartInstance = null;

async function loadAnalytics() {
    try {
        const res = await fetch('/api/analytics');
        if (!res.ok) return;

        const data = await res.json();

        // Update Stat Cards
        document.getElementById('statTotalStudents').textContent = data.total_students.toLocaleString();
        document.getElementById('statAvgScore').textContent = `${data.average_score}%`;
        document.getElementById('statAvgStudy').textContent = `${data.average_study_hours} hrs`;
        document.getElementById('statAvgAttendance').textContent = `${data.average_attendance}%`;

        // Configure Chart.js Global Options
        Chart.defaults.color = '#9ca3af';
        Chart.defaults.font.family = "'Plus Jakarta Sans', sans-serif";

        // Feature Importance Bar Chart
        const ctxImportance = document.getElementById('importanceChart').getContext('2d');
        if (importanceChartInstance) importanceChartInstance.destroy();
        
        importanceChartInstance = new Chart(ctxImportance, {
            type: 'bar',
            data: {
                labels: data.feature_importances.labels,
                datasets: [{
                    label: 'Importance Weight',
                    data: data.feature_importances.values,
                    backgroundColor: [
                        'rgba(99, 102, 241, 0.8)',
                        'rgba(6, 182, 212, 0.8)',
                        'rgba(16, 185, 129, 0.8)',
                        'rgba(245, 158, 11, 0.8)',
                        'rgba(139, 92, 246, 0.8)',
                        'rgba(239, 68, 68, 0.8)'
                    ],
                    borderRadius: 8
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: { display: false }
                },
                scales: {
                    y: {
                        beginAtZero: true,
                        grid: { color: 'rgba(255, 255, 255, 0.05)' }
                    },
                    x: {
                        grid: { display: false }
                    }
                }
            }
        });

        // Grade Distribution Doughnut Chart
        const ctxDistribution = document.getElementById('distributionChart').getContext('2d');
        if (distributionChartInstance) distributionChartInstance.destroy();

        distributionChartInstance = new Chart(ctxDistribution, {
            type: 'doughnut',
            data: {
                labels: data.score_distribution.labels,
                datasets: [{
                    data: data.score_distribution.counts,
                    backgroundColor: [
                        '#ef4444', // F
                        '#f97316', // D
                        '#f59e0b', // C
                        '#3b82f6', // B
                        '#10b981', // A
                        '#6366f1'  // A+
                    ],
                    borderWidth: 2,
                    borderColor: '#0f172a'
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: {
                        position: 'right',
                        labels: { boxWidth: 12, padding: 12 }
                    }
                }
            }
        });

    } catch (err) {
        console.error('Analytics loading error:', err);
    }
}
