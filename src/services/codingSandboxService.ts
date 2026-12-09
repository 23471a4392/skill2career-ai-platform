export interface SandboxValidationResult {
  isSyntaxValid: boolean;
  securityWarnings: string[];
  estimatedTimeComplexity: string;
  linesOfCode: number;
  hasComments: boolean;
  readabilityScore: number;
  suggestions: string[];
}

const UNSAFE_PATTERNS: { pattern: RegExp; warning: string }[] = [
  { pattern: /\beval\s*\(/, warning: 'Avoid dynamic code evaluation.' },
  { pattern: /document\.cookie/i, warning: 'Direct cookie access is restricted inside sandbox challenges.' },
  { pattern: /innerHTML\s*=/i, warning: 'Prefer textContent over innerHTML to avoid XSS injection.' },
  { pattern: /while\s*\(\s*true\s*\)/, warning: 'Infinite while(true) loop detected without explicit break verification.' },
];

export class CodingSandboxService {
  /**
   * Performs static structural validation, security checks, and heuristic Big-O complexity estimation
   * safely without executing untrusted dynamic code strings.
   */
  public analyzeSubmission(sourceCode: string): SandboxValidationResult {
    const code = (sourceCode || '').trim();
    if (!code) {
      return {
        isSyntaxValid: false,
        securityWarnings: ['Submission is empty. Write a solution before validating.'],
        estimatedTimeComplexity: 'Unknown',
        linesOfCode: 0,
        hasComments: false,
        readabilityScore: 0,
        suggestions: ['Start by defining your function signature and handling base/empty edge cases.'],
      };
    }

    const isSyntaxValid = this.checkBalancedDelimiters(code);
    const securityWarnings = UNSAFE_PATTERNS
      .filter(rule => rule.pattern.test(code))
      .map(rule => rule.warning);

    const estimatedTimeComplexity = this.estimateComplexity(code);
    const lines = code.split('\n').filter(l => l.trim().length > 0);
    const hasComments = /\/\/|\/\*/.test(code);
    const hasGuardClauses = /if\s*\([^)]*(length\s*===?\s*0|!\w+|null|undefined)/.test(code);

    let readabilityScore = 50;
    if (isSyntaxValid) readabilityScore += 20;
    if (hasComments) readabilityScore += 10;
    if (hasGuardClauses) readabilityScore += 10;
    if (securityWarnings.length === 0) readabilityScore += 10;

    const suggestions: string[] = [];
    if (!isSyntaxValid) suggestions.push('Check for unbalanced parentheses (), braces {}, or brackets [].');
    if (!hasGuardClauses) suggestions.push('Add edge-case guard clauses for empty arrays or null inputs.');
    if (!hasComments) suggestions.push('Include concise inline comments explaining non-obvious invariants.');
    if (estimatedTimeComplexity.includes('O(n^2)')) {
      suggestions.push('Consider using a HashMap/Set to optimize nested loop quadratic time down to O(n).');
    }
    if (suggestions.length === 0) {
      suggestions.push('Clean structure! Verify boundary inputs and submit your solution.');
    }

    return {
      isSyntaxValid,
      securityWarnings,
      estimatedTimeComplexity,
      linesOfCode: lines.length,
      hasComments,
      readabilityScore: Math.min(100, Math.max(0, readabilityScore)),
      suggestions,
    };
  }

  private checkBalancedDelimiters(code: string): boolean {
    const stack: string[] = [];
    const pairs: Record<string, string> = { ')': '(', '}': '{', ']': '[' };
    let inSingleQuote = false;
    let inDoubleQuote = false;

    for (let i = 0; i < code.length; i++) {
      const ch = code[i];
      const prev = code[i - 1];

      if (ch === "'" && !inDoubleQuote && prev !== '\\') {
        inSingleQuote = !inSingleQuote;
        continue;
      }
      if (ch === '"' && !inSingleQuote && prev !== '\\') {
        inDoubleQuote = !inDoubleQuote;
        continue;
      }
      if (inSingleQuote || inDoubleQuote) continue;

      if (ch === '(' || ch === '{' || ch === '[') {
        stack.push(ch);
      } else if (ch === ')' || ch === '}' || ch === ']') {
        if (stack.pop() !== pairs[ch]) return false;
      }
    }
    return stack.length === 0 && !inSingleQuote && !inDoubleQuote;
  }

  private estimateComplexity(code: string): string {
    const loopMatches = code.match(/\b(for|while)\s*\(/g) || [];
    if (loopMatches.length >= 2 && /for\s*\([^)]*\)[^{]*\{[\s\S]*\bfor\s*\(/.test(code)) {
      return 'O(n^2) — Nested iteration';
    }
    if (/\.sort\s*\(/.test(code)) {
      return 'O(n log n) — Sorting bound';
    }
    if (loopMatches.length >= 1 || /\.(map|filter|reduce|forEach)\s*\(/.test(code)) {
      return 'O(n) — Linear scan';
    }
    return 'O(1) — Constant time';
  }
}

export const codingSandboxServiceInstance = new CodingSandboxService();
