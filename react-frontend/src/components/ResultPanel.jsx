import React from 'react'

/**
 * Radial progress ring — pure CSS conic-gradient approach
 */
const RadialProgress = ({ score }) => {
  const pct = `${score}%`
  return (
    <div className="gauge-wrapper">
      <div
        className="radial-progress"
        style={{
          background: `conic-gradient(#6366f1 ${pct}, #1f293d 0deg)`,
        }}
      >
        <div className="inner-circle">
          <span className="score-number">{score}</span>
          <span className="score-unit">/ 100</span>
        </div>
      </div>
    </div>
  )
}

/**
 * ResultPanel — shows ML prediction output, grade, risk, and recommendations
 */
const ResultPanel = ({ prediction, isPredicting }) => {
  return (
    <section className="card result-card">
      <div className="card-header">
        <h2>
          <i className="fa-solid fa-square-poll-vertical" /> AI Score Prediction
        </h2>
        <p>Machine Learning output &amp; tailored performance advice</p>
      </div>

      {prediction ? (
        <div className="result-content">
          {/* Score + grade row */}
          <div className="score-display-box">
            <RadialProgress score={prediction.predicted_score} />

            <div className="score-details">
              <div className="grade-pill-container">
                <span className="grade-badge">Grade {prediction.grade}</span>
                <span className="grade-label">{prediction.grade_label}</span>
              </div>

              <div className="risk-meter">
                <span className="risk-title">Academic Risk:</span>
                <span
                  className="risk-badge"
                  style={{
                    backgroundColor: `${prediction.risk_color}22`,
                    color: prediction.risk_color,
                    borderColor: prediction.risk_color,
                  }}
                >
                  {prediction.risk_level} Risk
                </span>
              </div>
            </div>
          </div>

          {/* Recommendations */}
          <div className="recommendations-box">
            <h3>
              <i className="fa-solid fa-lightbulb" /> Actionable AI Advice
            </h3>
            <ul className="recommendations-list">
              {prediction.recommendations.map((rec, i) => (
                <li key={i}>
                  <i className="fa-solid fa-circle-check" />
                  {rec}
                </li>
              ))}
            </ul>
          </div>
        </div>
      ) : (
        <div className="loading-state">
          {isPredicting ? (
            <i className="fa-solid fa-spinner fa-spin" />
          ) : (
            <i className="fa-solid fa-brain fa-bounce" />
          )}
          <p>
            {isPredicting
              ? 'Running ML prediction…'
              : 'Adjust settings and click predict to view AI evaluation…'}
          </p>
        </div>
      )}
    </section>
  )
}

export default ResultPanel
