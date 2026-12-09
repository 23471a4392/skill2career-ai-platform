export const CAREER_MATCH_WEIGHTS = {
  degreeCompatibility: 0.15,
  skillProficiency: 0.40,
  interestAlignment: 0.20,
  strengthSynergy: 0.15,
  goalAndExperience: 0.10,
} as const;

export const JOB_READINESS_WEIGHTS = {
  skillsMastery: 0.35,
  roadmapProgress: 0.25,
  portfolioProjects: 0.20,
  certifications: 0.10,
  interviewPrep: 0.10,
} as const;

export const STORAGE_KEYS = {
  PROFILE: 'skill2career_user_profile_v1',
  AUTH_SESSION: 'skill2career_auth_session_v1',
  NOTIFICATIONS: 'skill2career_notifications_v1',
  ASSESSMENT_HISTORY: 'skill2career_assessment_history_v1',
  MOCK_SESSIONS: 'skill2career_mock_interview_sessions_v1',
  MENTOR_BOOKINGS: 'skill2career_mentor_bookings_v1',
  STUDY_TASKS: 'skill2career_study_tasks_v1',
  STUDY_NOTES: 'skill2career_study_notes_v1',
  THEME: 'skill2career_theme_v1',
} as const;

export const PLATFORM_LIMITS = {
  MAX_COMPARISON_CAREERS: 3,
  MAX_RECENT_NOTIFICATIONS: 30,
  DEFAULT_WEEKLY_STUDY_HOURS: 12,
  BURNOUT_WEEKLY_HOURS_THRESHOLD: 35,
} as const;
