import React from 'react'

/**
 * Navbar with logo, tab switcher, and ML badge
 */
const Navbar = ({ activeTab, setActiveTab }) => {
  return (
    <header className="navbar">
      <div className="logo">
        <i className="fa-solid fa-graduation-cap logo-icon" />
        <div className="logo-text">
          <h1>
            EduPredict AI{' '}
            <span className="react-tag">React</span>
          </h1>
          <p>Student Performance Prediction &amp; Analytics</p>
        </div>
      </div>

      <div className="header-actions">
        <div className="tab-buttons">
          <button
            id="tab-predictor"
            className={`tab-btn ${activeTab === 'predict' ? 'active' : ''}`}
            onClick={() => setActiveTab('predict')}
          >
            <i className="fa-solid fa-sliders" /> Predictor
          </button>
          <button
            id="tab-analytics"
            className={`tab-btn ${activeTab === 'analytics' ? 'active' : ''}`}
            onClick={() => setActiveTab('analytics')}
          >
            <i className="fa-solid fa-chart-pie" /> Analytics
          </button>
        </div>
        <span className="badge badge-pulse">
          <i className="fa-solid fa-brain" /> Random Forest ML
        </span>
      </div>
    </header>
  )
}

export default Navbar
