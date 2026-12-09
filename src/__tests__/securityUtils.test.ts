import { describe, it, expect } from 'vitest';
import {
  sanitizeTextInput,
  escapeHtml,
  isSafeExternalUrl,
  safeJsonParse,
  validateEmailFormat,
} from '../utils/security';

describe('Security Utilities', () => {
  it('parses valid JSON arrays and objects while rejecting prototype pollution payloads', () => {
    expect(safeJsonParse('[{"id":1}]', [])).toEqual([{ id: 1 }]);
    expect(safeJsonParse('{"name":"Aarav"}', {})).toEqual({ name: 'Aarav' });
    expect(safeJsonParse('{"__proto__":{"admin":true}}', { safe: true })).toEqual({ safe: true });
    expect(safeJsonParse('{invalid json', { fallback: 1 })).toEqual({ fallback: 1 });
  });

  it('sanitizes control characters and angle brackets from text inputs', () => {
    expect(sanitizeTextInput('  <script>alert(1)</script>  ')).toBe('scriptalert(1)/script');
    expect(escapeHtml('<b>Test & "Quote"</b>')).toBe('&lt;b&gt;Test &amp; &quot;Quote&quot;&lt;/b&gt;');
  });

  it('validates external URLs and email formats strictly', () => {
    expect(isSafeExternalUrl('https://youtube.com/watch?v=123')).toBe(true);
    expect(isSafeExternalUrl('javascript:alert(1)')).toBe(false);
    expect(validateEmailFormat('student@skill2career.com')).toBe(true);
    expect(validateEmailFormat('not-an-email')).toBe(false);
  });
});
