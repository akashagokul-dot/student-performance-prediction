// Preset scenarios for quick testing
export const PRESETS = [
  {
    id: 'top',
    label: '🌟 High Achiever',
    study_hours: 28,
    attendance: 96,
    prev_score: 90,
    sleep_hours: 8,
    tutoring_sessions: 2,
    extracurricular: 1,
  },
  {
    id: 'balanced',
    label: '⚡ Balanced',
    study_hours: 18,
    attendance: 85,
    prev_score: 75,
    sleep_hours: 7.5,
    tutoring_sessions: 1,
    extracurricular: 1,
  },
  {
    id: 'struggling',
    label: '⚠️ At-Risk',
    study_hours: 6,
    attendance: 62,
    prev_score: 52,
    sleep_hours: 5.5,
    tutoring_sessions: 0,
    extracurricular: 0,
  },
  {
    id: 'sleep_deprived',
    label: '🌙 Low Sleep',
    study_hours: 25,
    attendance: 90,
    prev_score: 78,
    sleep_hours: 4.5,
    tutoring_sessions: 2,
    extracurricular: 0,
  },
]

export const DEFAULT_FORM = {
  study_hours: 15,
  attendance: 85,
  prev_score: 75,
  sleep_hours: 7.5,
  tutoring_sessions: 1,
  extracurricular: 1,
}
