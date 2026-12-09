import { describe, it, expect } from 'vitest';
import {
  CAREER_MATCH_WEIGHTS,
  JOB_READINESS_WEIGHTS,
  STORAGE_KEYS,
  PLATFORM_LIMITS,
} from '../constants/appConfig';

describe('App Configuration Constants', () => {
  it('ensures career matching and job readiness factor weights sum cleanly to 1.0', () => {
    const careerSum = Object.values(CAREER_MATCH_WEIGHTS).reduce((a, b) => a + b, 0);
    const readinessSum = Object.values(JOB_READINESS_WEIGHTS).reduce((a, b) => a + b, 0);

    expect(careerSum).toBeCloseTo(1.0, 5);
    expect(readinessSum).toBeCloseTo(1.0, 5);
  });

  it('provides unique localStorage keys and sensible platform bounds', () => {
    const keys = Object.values(STORAGE_KEYS);
    expect(new Set(keys).size).toBe(keys.length);
    expect(PLATFORM_LIMITS.MAX_COMPARISON_CAREERS).toBe(3);
  });
});
