import React, { useState, useEffect } from 'react'
import Navbar from './components/Navbar'
import InputForm from './components/InputForm'
import ResultPanel from './components/ResultPanel'
import AnalyticsSection from './components/AnalyticsSection'
import { DEFAULT_FORM } from './constants'

/* ─── Toast ──────────────────────────────────────────────── */
const Toast = ({ message }) =>
  message ? (
    <div className="toast-notification">
      <i className="fa-solid fa-circle-check" /> {message}
    </div>
  ) : null

/* ─── Root App ───────────────────────────────────────────── */
const App = () => {
  const [activeTab, setActiveTab] = useState('predict')
  const [formData, setFormData] = useState(DEFAULT_FORM)
  const [prediction, setPrediction] = useState(null)
  const [isPredicting, setIsPredicting] = useState(false)
  const [analytics, setAnalytics] = useState(null)
  const [isLoadingAnalytics, setIsLoadingAnalytics] = useState(false)
  const [toast, setToast] = useState(null)

  /* ── Toast helper ── */
  const showToast = (msg) => {
    setToast(msg)
    setTimeout(() => setToast(null), 3000)
  }

  /* ── Fetch analytics on mount ── */
  useEffect(() => {
    fetchAnalytics()
    handlePredict(DEFAULT_FORM)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  const fetchAnalytics = async () => {
    setIsLoadingAnalytics(true)
    try {
      const res = await fetch('/api/analytics')
      if (!res.ok) throw new Error('Failed to load analytics')
      const data = await res.json()
      setAnalytics(data)
    } catch (err) {
      console.error('Analytics fetch error:', err)
    } finally {
      setIsLoadingAnalytics(false)
    }
  }

  /* ── Prediction call ── */
  const handlePredict = async (params = formData) => {
    setIsPredicting(true)
    try {
      const res = await fetch('/api/predict', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(params),
      })
      const data = await res.json()
      if (res.ok) {
        setPrediction(data)
      } else {
        showToast(data.error || 'Prediction failed')
      }
    } catch (err) {
      console.error('Predict error:', err)
      showToast('Server connection error — is Flask running on port 5000?')
    } finally {
      setIsPredicting(false)
    }
  }

  return (
    <div className="app-container">
      {/* Header */}
      <Navbar activeTab={activeTab} setActiveTab={setActiveTab} />

      {/* Toast */}
      <Toast message={toast} />

      {/* ── Predictor Tab ── */}
      {activeTab === 'predict' && (
        <main className="main-grid">
          <InputForm
            formData={formData}
            setFormData={setFormData}
            onPredict={handlePredict}
            isPredicting={isPredicting}
            showToast={showToast}
          />
          <ResultPanel prediction={prediction} isPredicting={isPredicting} />
        </main>
      )}

      {/* ── Analytics Tab ── */}
      {activeTab === 'analytics' && (
        <AnalyticsSection analytics={analytics} isLoading={isLoadingAnalytics} />
      )}

      {/* Footer */}
      <footer className="footer">
        <p>
          Built with <i className="fa-solid fa-heart heart-icon" /> using{' '}
          <strong>React 18</strong> + <strong>Vite</strong> + <strong>Recharts</strong> ·
          Flask REST API · Scikit-Learn Random Forest
        </p>
      </footer>
    </div>
  )
}

export default App
