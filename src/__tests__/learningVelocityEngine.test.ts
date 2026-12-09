import { describe, it, expect } from 'vitest';
import { LearningVelocityEngine } from '../engines/learningVelocityEngine';
import { DEMO_PROFILES } from '../data/demoProfiles';

describe('LearningVelocityEngine', () => {
  const engine = new LearningVelocityEngine();

  it('reduces estimated weeks when weekly study hours increase', () => {
    const slowPace = engine.estimateVelocity(DEMO_PROFILES.student, 6, 'data-analyst');
    const steadyPace = engine.estimateVelocity(DEMO_PROFILES.student, 18, 'data-analyst');

    expect(steadyPace.estimatedWeeksToJobReady).toBeLessThanOrEqual(slowPace.estimatedWeeksToJobReady);
    expect(steadyPace.burnoutRisk).toBe('Low');
    expect(steadyPace.forecastCurve[0].week).toBe(0);
    expect(steadyPace.forecastCurve[steadyPace.forecastCurve.length - 1].projectedReadiness).toBeGreaterThanOrEqual(
      steadyPace.forecastCurve[0].projectedReadiness
    );
  });

  it('flags High burnout risk at 40+ hours per week and calculates streak multiplier', () => {
    const profileWithStreak = { ...DEMO_PROFILES.student, streakDays: 10 };
    const report = engine.estimateVelocity(profileWithStreak, 40, 'fullstack-developer');

    expect(report.burnoutRisk).toBe('High');
    expect(report.streakMultiplier).toBeGreaterThan(1);
    expect(report.paceAdvice).toContain('fatigue');
  });
});
