import { describe, it, expect } from 'vitest';
import { AdvancedRecommendationEngine } from '../engines/advancedRecommendationEngine';
import { DEMO_PROFILES } from '../data/demoProfiles';

describe('AdvancedRecommendationEngine', () => {
  const engine = new AdvancedRecommendationEngine();

  it('produces category-diversified career recommendations and language-matched resources', () => {
    const teluguProfile = { ...DEMO_PROFILES.student, preferredLanguage: 'Telugu' as const };
    const bundle = engine.generateRecommendations(teluguProfile, 6);

    expect(bundle.diversifiedCareers).toHaveLength(6);
    const categories = new Set(bundle.diversifiedCareers.map(c => c.category));
    expect(categories.size).toBeGreaterThanOrEqual(3);
    expect(bundle.priorityResources.length).toBeGreaterThan(0);
    expect(bundle.nextBestActions.length).toBeGreaterThan(0);
  });

  it('omits project prompt once user has completed 2+ portfolio projects', () => {
    const experienced = {
      ...DEMO_PROFILES.student,
      completedProjectIds: ['proj-1', 'proj-2'],
      completedInterviewQuestionIds: ['q1', 'q2', 'q3', 'q4', 'q5'],
    };

    const bundle = engine.generateRecommendations(experienced, 4);
    expect(bundle.nextBestActions.some(a => a.type === 'Project')).toBe(false);
    expect(bundle.nextBestActions.some(a => a.type === 'Interview')).toBe(false);
  });
});
