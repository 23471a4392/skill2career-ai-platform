import { describe, it, expect } from 'vitest';
import { CompanyPlacementService } from '../services/companyPlacementService';
import { DEMO_PROFILES } from '../data/demoProfiles';

describe('CompanyPlacementService', () => {
  const service = new CompanyPlacementService();

  it('lists all company categories and filters by category and hiring location', () => {
    const categories = service.getCategories();
    expect(categories.length).toBeGreaterThanOrEqual(5);

    const faangBengaluru = service.findMatchingCompanies(DEMO_PROFILES.student, 'faang', 'Bengaluru');
    expect(faangBengaluru.length).toBeGreaterThan(0);
    expect(faangBengaluru.every(m => m.category === 'faang')).toBe(true);
    expect(faangBengaluru[0].recommendedRoundFocus.length).toBeGreaterThan(0);
  });

  it('evaluates higher fit labels for more complete profiles', () => {
    const readyProfile = {
      ...DEMO_PROFILES.student,
      completedProjectIds: ['p1', 'p2'],
      completedRoadmapTaskIds: ['r1', 'r2', 'r3', 'r4', 'r5', 'r6'],
      completedCertIds: ['c1', 'c2'],
      completedInterviewQuestionIds: ['q1', 'q2', 'q3', 'q4', 'q5'],
    };

    const matches = service.findMatchingCompanies(readyProfile, 'it-giants');
    expect(matches[0].readinessFitPct).toBeGreaterThanOrEqual(75);
    expect(matches[0].fitLabel).toBe('Strong Contender');
  });
});
