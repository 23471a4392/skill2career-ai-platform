import { describe, it, expect } from 'vitest';
import { CareerPathOptimizer } from '../engines/careerPathOptimizer';
import { DEMO_PROFILES } from '../data/demoProfiles';

describe('CareerPathOptimizer', () => {
  const optimizer = new CareerPathOptimizer();

  it('inserts an intermediate stepping stone when readiness is low for a high-difficulty role', () => {
    const nonTechProfile = {
      ...DEMO_PROFILES.switcher,
      skills: [{ name: 'Advanced Excel', category: 'Data & AI', proficiency: 'Intermediate' as const }],
    };

    const trajectory = optimizer.optimizeTrajectory(nonTechProfile, 'machine-learning-engineer');
    expect(trajectory.hops.length).toBeGreaterThanOrEqual(2);
    expect(trajectory.totalTransitionMonths).toBeGreaterThan(3);
    expect(trajectory.roiEfficiencyScore).toBeGreaterThan(0);
  });

  it('ranks candidate career paths by descending ROI efficiency score', () => {
    const ranked = optimizer.rankOptimalPaths(DEMO_PROFILES.student, ['data-analyst', 'machine-learning-engineer', 'frontend-developer']);
    expect(ranked).toHaveLength(3);
    expect(ranked[0].roiEfficiencyScore).toBeGreaterThanOrEqual(ranked[1].roiEfficiencyScore);
    expect(ranked[1].roiEfficiencyScore).toBeGreaterThanOrEqual(ranked[2].roiEfficiencyScore);
  });
});
