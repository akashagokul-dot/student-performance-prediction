import React from 'react'
import { ImportanceChart, DistributionChart } from './Charts'

/* ─── Stat card ──────────────────────────────────────────── */
const StatCard = ({ icon, iconClass, value, label }) => (
  <div className="stat-card">
    <div className={`stat-icon ${iconClass}`}>
      <i className={icon} />
    </div>
    <div className="stat-info">
      <span className="stat-value">{value}</span>
      <span className="stat-label">{label}</span>
    </div>
  </div>
)

/**
 * AnalyticsSection — dataset stats + feature importance + grade distribution
 */
const AnalyticsSection = ({ analytics, isLoading }) => {
  if (isLoading) {
    return (
      <div className="loading-state">
        <i className="fa-solid fa-spinner fa-spin" />
        <p>Loading analytics data from backend…</p>
      </div>
    )
  }

  if (!analytics) {
    return (
      <div className="loading-state">
        <i className="fa-solid fa-circle-exclamation" />
        <p>Analytics unavailable. Make sure the Flask backend is running.</p>
      </div>
    )
  }

  return (
    <section className="analytics-section">
      <div className="section-title">
        <h2>
          <i className="fa-solid fa-chart-pie" /> Dataset &amp; Feature Analytics
        </h2>
        <p>Random Forest model weight distributions across {analytics.total_students.toLocaleString()} student records</p>
      </div>

      {/* Stat cards */}
      <div className="analytics-grid">
        <StatCard
          icon="fa-solid fa-users"
          iconClass="icon-blue"
          value={analytics.total_students.toLocaleString()}
          label="Students Analyzed"
        />
        <StatCard
          icon="fa-solid fa-award"
          iconClass="icon-green"
          value={`${analytics.average_score}%`}
          label="Average Final Score"
        />
        <StatCard
          icon="fa-solid fa-clock"
          iconClass="icon-purple"
          value={`${analytics.average_study_hours} hrs`}
          label="Avg Study / Week"
        />
        <StatCard
          icon="fa-solid fa-calendar-check"
          iconClass="icon-orange"
          value={`${analytics.average_attendance}%`}
          label="Avg Attendance"
        />
      </div>

      {/* Charts */}
      <div className="charts-grid">
        <div className="card chart-card">
          <h3>
            <i className="fa-solid fa-scale-balanced" /> Feature Importance
          </h3>
          <p className="chart-subtitle">Random Forest Feature Weight Contributions</p>
          <div className="chart-container">
            <ImportanceChart data={analytics.feature_importances} />
          </div>
        </div>

        <div className="card chart-card">
          <h3>
            <i className="fa-solid fa-chart-column" /> Grade Distribution
          </h3>
          <p className="chart-subtitle">Distribution across academic grade bands</p>
          <div className="chart-container">
            <DistributionChart data={analytics.score_distribution} />
          </div>
        </div>
      </div>
    </section>
  )
}

export default AnalyticsSection
