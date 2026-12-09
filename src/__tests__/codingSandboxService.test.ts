import { describe, it, expect } from 'vitest';
import { CodingSandboxService } from '../services/codingSandboxService';

describe('CodingSandboxService', () => {
  const sandbox = new CodingSandboxService();

  it('detects unbalanced brackets and security risks in code submissions', () => {
    const broken = 'function test(arr) { if (arr.length === 0) return []; document.cookie; ';
    const result = sandbox.analyzeSubmission(broken);

    expect(result.isSyntaxValid).toBe(false);
    expect(result.securityWarnings.length).toBeGreaterThan(0);
    expect(result.suggestions.some(s => s.includes('unbalanced'))).toBe(true);
  });

  it('estimates O(n) vs O(n^2) complexity and scores clean code highly', () => {
    const linear = `
      // Hash lookup for Two Sum
      function twoSum(nums: number[], target: number) {
        if (nums.length === 0) return [];
        const seen = new Map();
        for (let i = 0; i < nums.length; i++) {
          seen.set(nums[i], i);
        }
        return [];
      }
    `;
    const quadratic = `
      function pairs(nums: number[]) {
        for (let i = 0; i < nums.length; i++) {
          for (let j = i + 1; j < nums.length; j++) {}
        }
      }
    `;

    const linearRes = sandbox.analyzeSubmission(linear);
    const quadRes = sandbox.analyzeSubmission(quadratic);

    expect(linearRes.isSyntaxValid).toBe(true);
    expect(linearRes.estimatedTimeComplexity).toContain('O(n)');
    expect(linearRes.readabilityScore).toBeGreaterThanOrEqual(90);

    expect(quadRes.estimatedTimeComplexity).toContain('O(n^2)');
    expect(quadRes.suggestions.some(s => s.includes('HashMap'))).toBe(true);
  });
});
