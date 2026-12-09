import { describe, it, expect } from 'vitest';
import { MarketSalaryEngine } from '../engines/marketSalaryEngine';

describe('MarketSalaryEngine', () => {
  const engine = new MarketSalaryEngine();

  it('scales compensation proportionally with experience and location tier', () => {
    const fresherTier2 = engine.projectCompensation({
      careerId: 'data-analyst',
      yearsExperience: 0,
      locationTier: 'Tier-2 Hub',
      skillReadinessPct: 60,
      certificationsCount: 0,
    });

    const seniorRemote = engine.projectCompensation({
      careerId: 'data-analyst',
      yearsExperience: 5,
      locationTier: 'Remote Global',
      skillReadinessPct: 90,
      certificationsCount: 2,
    });

    expect(seniorRemote.medianLPA).toBeGreaterThan(fresherTier2.medianLPA * 2);
    expect(seniorRemote.certificationPremiumPct).toBe(12);
    expect(fresherTier2.minLPA).toBeLessThan(fresherTier2.medianLPA);
    expect(fresherTier2.medianLPA).toBeLessThan(fresherTier2.maxLPA);
  });

  it('produces a strictly increasing 5-year compensation trajectory', () => {
    const projection = engine.projectCompensation({
      careerId: 'frontend-developer',
      yearsExperience: 2,
      locationTier: 'Tier-1 Metro',
      skillReadinessPct: 75,
      certificationsCount: 1,
    });

    expect(projection.trajectory5Year).toHaveLength(6);
    for (let i = 1; i < projection.trajectory5Year.length; i++) {
      expect(projection.trajectory5Year[i].expectedLPA).toBeGreaterThan(
        projection.trajectory5Year[i - 1].expectedLPA
      );
    }
  });
});
