import React from 'react'
import { PRESETS } from '../constants'

/**
 * SliderField — labeled range input with live value display
 */
const SliderField = ({ id, label, icon, min, max, step, value, unit, onChange }) => (
  <div className="form-group">
    <div className="label-row">
      <label htmlFor={id}>
        <i className={icon} /> {label}
      </label>
      <span className="val-display">
        {value} {unit}
      </span>
    </div>
    <input
      type="range"
      id={id}
      min={min}
      max={max}
      step={step}
      value={value}
      onChange={onChange}
    />
  </div>
)

/**
 * InputForm — left panel with all student parameters
 */
const InputForm = ({ formData, setFormData, onPredict, isPredicting, showToast }) => {
  const handleChange = (e) => {
    const { id, value } = e.target
    setFormData((prev) => ({ ...prev, [id]: parseFloat(value) }))
  }

  const applyPreset = (preset) => {
    const params = {
      study_hours: preset.study_hours,
      attendance: preset.attendance,
      prev_score: preset.prev_score,
      sleep_hours: preset.sleep_hours,
      tutoring_sessions: preset.tutoring_sessions,
      extracurricular: preset.extracurricular,
    }
    setFormData(params)
    showToast(`Applied: ${preset.label}`)
    onPredict(params)
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    onPredict(formData)
  }

  return (
    <section className="card input-card">
      <div className="card-header">
        <h2>
          <i className="fa-solid fa-sliders" /> Student Inputs
        </h2>
        <p>Adjust parameters or pick a preset scenario</p>
      </div>

      {/* Preset buttons */}
      <div className="presets-bar">
        <span className="presets-title">Presets:</span>
        {PRESETS.map((p) => (
          <button
            key={p.id}
            id={`preset-${p.id}`}
            className="btn-preset"
            onClick={() => applyPreset(p)}
          >
            {p.label}
          </button>
        ))}
      </div>

      <form onSubmit={handleSubmit} className="predictor-form">
        <SliderField
          id="study_hours"
          label="Weekly Study Hours"
          icon="fa-solid fa-book-open"
          min={2}
          max={35}
          step={0.5}
          value={formData.study_hours}
          unit="hrs"
          onChange={handleChange}
        />

        <SliderField
          id="attendance"
          label="Attendance Percentage"
          icon="fa-solid fa-user-check"
          min={40}
          max={100}
          step={1}
          value={formData.attendance}
          unit="%"
          onChange={handleChange}
        />

        <SliderField
          id="prev_score"
          label="Previous Exam Score"
          icon="fa-solid fa-chart-line"
          min={30}
          max={100}
          step={1}
          value={formData.prev_score}
          unit="%"
          onChange={handleChange}
        />

        <SliderField
          id="sleep_hours"
          label="Sleep Hours / Night"
          icon="fa-solid fa-bed"
          min={4}
          max={10}
          step={0.5}
          value={formData.sleep_hours}
          unit="hrs"
          onChange={handleChange}
        />

        {/* Dropdowns row */}
        <div className="form-row-2col">
          <div className="form-group">
            <label htmlFor="tutoring_sessions">
              <i className="fa-solid fa-chalkboard-user" /> Weekly Tutoring
            </label>
            <select
              id="tutoring_sessions"
              value={formData.tutoring_sessions}
              onChange={handleChange}
            >
              <option value="0">0 Sessions</option>
              <option value="1">1 Session/wk</option>
              <option value="2">2 Sessions/wk</option>
              <option value="3">3 Sessions/wk</option>
              <option value="4">4+ Sessions/wk</option>
            </select>
          </div>

          <div className="form-group">
            <label htmlFor="extracurricular">
              <i className="fa-solid fa-person-running" /> Extracurriculars
            </label>
            <select
              id="extracurricular"
              value={formData.extracurricular}
              onChange={handleChange}
            >
              <option value="1">Yes (Active)</option>
              <option value="0">No (None)</option>
            </select>
          </div>
        </div>

        <button
          id="btn-predict"
          type="submit"
          className="btn btn-primary"
          disabled={isPredicting}
        >
          {isPredicting ? (
            <span>
              <i className="fa-solid fa-spinner fa-spin" /> Calculating…
            </span>
          ) : (
            <span>
              <i className="fa-solid fa-wand-magic-sparkles" /> Run ML Prediction
            </span>
          )}
        </button>
      </form>
    </section>
  )
}

export default InputForm
