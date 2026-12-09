import { describe, it, expect } from 'vitest';
import { AnalyticsIntelligenceService } from '../services/analyticsIntelligenceService';
import { DEMO_PROFILES } from '../data/demoProfiles';

describe('AnalyticsIntelligenceService', () => {
  const service = new AnalyticsIntelligenceService();

  it('computes domain radar breakdown and percentile ranking', () => {
    const summary = service.summarizeUserAnalytics(DEMO_PROFILES.student);
    expect(summary.domainBreakdown.length).toBeGreaterThanOrEqual(5);
    expect(summary.readinessPercentile).toBeGreaterThanOrEqual(10);
    expect(summary.readinessPercentile).toBeLessThanOrEqual(99);
    expect(summary.strongestDomain).toBeTruthy();
  });

  it('classifies users with high streak and artifacts as High Momentum', () => {
    const activeUser = {
      ...DEMO_PROFILES.student,
      streakDays: 12,
      completedProjectIds: ['p1', 'p2'],
      completedRoadmapTaskIds: ['r1', 'r2', 'r3'],
      completedInterviewQuestionIds: ['q1', 'q2', 'q3'],
    };

    const summary = service.summarizeUserAnalytics(activeUser);
    expect(summary.engagementTier).toBe('High Momentum');
    expect(summary.completedArtifactsCount).toBeGreaterThanOrEqual(8);
  });
});
