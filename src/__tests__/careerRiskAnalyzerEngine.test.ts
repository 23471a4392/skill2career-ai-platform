import { describe, it, expect } from 'vitest';
import { CareerRiskAnalyzerEngine } from '../engines/careerRiskAnalyzerEngine';
import { DEMO_PROFILES } from '../data/demoProfiles';

describe('CareerRiskAnalyzerEngine', () => {
  const engine = new CareerRiskAnalyzerEngine();

  it('flags High skill concentration risk when user profile has fewer than 3 skills', () => {
    const narrowProfile = {
      ...DEMO_PROFILES.student,
      skills: [{ name: 'Python', category: 'Programming', proficiency: 'Beginner' as const }],
    };

    const report = engine.analyzeRisk(narrowProfile, 'data-analyst');
    expect(report.skillConcentrationRisk).toBe('High');
    expect(report.mitigationActions.some(a => a.includes('Diversify'))).toBe(true);
  });

  it('scores AI/ML and Cybersecurity roles with high automation resilience', () => {
    const report = engine.analyzeRisk(DEMO_PROFILES.student, 'machine-learning-engineer');
    expect(report.automationResilienceScore).toBeGreaterThanOrEqual(80);
    expect(report.marketStabilityScore).toBeGreaterThanOrEqual(85);
    expect(report.estimatedSkillHalfLifeYears).toBeGreaterThan(2);
  });
});
