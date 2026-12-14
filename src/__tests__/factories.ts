import { UserProfile, UserSkill } from '../types';
import { DEMO_PROFILES } from '../data/demoProfiles';

/**
 * Builds an isolated, deterministic UserProfile fixture for unit & integration tests.
 */
export function buildTestProfile(overrides: Partial<UserProfile> = {}): UserProfile {
  const base: UserProfile = {
    ...DEMO_PROFILES.student,
    id: `test-profile-${Date.now()}`,
    fullName: 'Test Learner',
    email: 'test.learner@skill2career.dev',
    skills: DEMO_PROFILES.student.skills.map(s => ({ ...s })),
    interests: [...DEMO_PROFILES.student.interests],
    strengths: [...DEMO_PROFILES.student.strengths],
    careerPreferences: [...DEMO_PROFILES.student.careerPreferences],
    bookmarkedCareerIds: [...DEMO_PROFILES.student.bookmarkedCareerIds],
    savedResourceIds: [...DEMO_PROFILES.student.savedResourceIds],
    completedCourseIds: [],
    completedProjectIds: [],
    completedCertIds: [],
    completedInterviewQuestionIds: [],
    completedRoadmapTaskIds: [],
    streakDays: 3,
    lastActiveDate: '2026-06-01T10:00:00.000Z',
    onboardingCompleted: true,
  };

  return {
    ...base,
    ...overrides,
  };
}

/**
 * Helper to create typed UserSkill entries cleanly in test specs.
 */
export function buildTestSkill(
  name: string,
  proficiency: UserSkill['proficiency'] = 'Intermediate',
  category: string = 'Programming'
): UserSkill {
  return { name, proficiency, category };
}
