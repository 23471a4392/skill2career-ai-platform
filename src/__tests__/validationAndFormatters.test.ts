import { describe, it, expect } from 'vitest';
import {
  validateEmail,
  validatePasswordStrength,
  validateGraduationYear,
  validateUrl,
} from '../utils/validation';
import {
  formatCurrencyINR,
  formatCurrencyUSD,
  formatStudyHours,
  getLanguageNativeLabel,
} from '../utils/formatters';

describe('Validation & Formatter Utilities', () => {
  it('evaluates password strength levels and graduation year boundaries', () => {
    expect(validatePasswordStrength('abc').label).toBe('Too Weak');
    expect(validatePasswordStrength('Skill2Career!2026').label).toBe('Strong');
    expect(validateEmail('priya@example.com')).toBe(true);
    expect(validateEmail('bad-email')).toBe(false);
    expect(validateGraduationYear(2025).isValid).toBe(true);
    expect(validateGraduationYear(1920).isValid).toBe(false);
    expect(validateUrl('https://skill2career.com')).toBe(true);
    expect(validateUrl('ftp://bad')).toBe(false);
  });

  it('formats INR LPA, USD currency, study hours, and regional scripts', () => {
    expect(formatCurrencyINR(12.5)).toBe('₹12.5 LPA');
    expect(formatCurrencyUSD(95000)).toBe('$95,000');
    expect(formatStudyHours(1)).toBe('1 hr');
    expect(formatStudyHours(14)).toBe('14 hrs');
    expect(getLanguageNativeLabel('Telugu')).toContain('తెలుగు');
  });
});
