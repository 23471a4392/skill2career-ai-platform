import React, { useState } from 'react';
import { Terminal, Play, ShieldAlert, CheckCircle2, Sparkles } from 'lucide-react';
import { CodingSandboxService, SandboxValidationResult } from '../../services/codingSandboxService';
import { Button } from '../common/Button';
import { Badge } from '../common/Badge';
import { CopyButton } from '../common/CopyButton';

const sandboxService = new CodingSandboxService();

const STARTER_SNIPPETS: Record<string, string> = {
  twoSum: `// O(n) Hash Map Lookup\nfunction twoSum(nums: number[], target: number): number[] {\n  if (nums.length === 0) return [];\n  const seen = new Map<number, number>();\n  for (let i = 0; i < nums.length; i++) {\n    const diff = target - nums[i];\n    if (seen.has(diff)) return [seen.get(diff)!, i];\n    seen.set(nums[i], i);\n  }\n  return [];\n}`,
  sqlWindow: `-- Monthly cohort retention window query\nSELECT\n  user_id,\n  DATE_TRUNC('month', activity_date) AS cohort_month,\n  COUNT(*) OVER (PARTITION BY user_id) AS active_events\nFROM user_sessions;`,
};

export const CodeChallengeSandbox: React.FC = () => {
  const [code, setCode] = useState<string>(STARTER_SNIPPETS.twoSum);
  const [analysis, setAnalysis] = useState<SandboxValidationResult | null>(null);

  const handleAnalyze = () => {
    setAnalysis(sandboxService.analyzeSubmission(code));
  };

  return (
    <div className="p-6 rounded-3xl dark:bg-slate-900 bg-white border dark:border-slate-800 border-slate-200 shadow-md space-y-4">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <Terminal className="w-5 h-5 text-purple-500" />
          <div>
            <h3 className="text-base font-bold text-slate-900 dark:text-white">
              Static Code Quality & Complexity Analyzer
            </h3>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Validate syntax balance, XSS/security safety, and Big-O complexity before interviews.
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <Button variant="outline" size="sm" onClick={() => setCode(STARTER_SNIPPETS.twoSum)}>
            Load Two-Sum
          </Button>
          <CopyButton text={code} label="Copy" />
        </div>
      </div>

      <textarea
        rows={9}
        value={code}
        onChange={e => setCode(e.target.value)}
        aria-label="Code solution editor"
        spellCheck={false}
        className="w-full p-4 rounded-2xl font-mono text-xs dark:bg-slate-950 bg-slate-50 border dark:border-slate-800 border-slate-300 text-slate-800 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-purple-500"
      />

      <div className="flex items-center justify-between">
        <span className="text-xs text-slate-500 dark:text-slate-400">
          Lines: {code.split('\n').length}
        </span>
        <Button variant="primary" size="sm" onClick={handleAnalyze} leftIcon={<Play className="w-4 h-4" />}>
          Analyze Solution
        </Button>
      </div>

      {analysis && (
        <div className="p-4 rounded-2xl dark:bg-slate-950 bg-slate-50 border dark:border-slate-800 border-slate-200 space-y-3">
          <div className="flex flex-wrap items-center gap-2">
            <Badge variant={analysis.isSyntaxValid ? 'emerald' : 'rose'}>
              {analysis.isSyntaxValid ? 'Syntax Balanced' : 'Delimiter Mismatch'}
            </Badge>
            <Badge variant="purple">{analysis.estimatedTimeComplexity}</Badge>
            <Badge variant="amber">Readability {analysis.readabilityScore}/100</Badge>
          </div>

          {analysis.securityWarnings.length > 0 && (
            <div className="text-xs text-rose-500 space-y-1">
              {analysis.securityWarnings.map((w, i) => (
                <p key={i} className="flex items-center gap-1.5 font-semibold">
                  <ShieldAlert className="w-3.5 h-3.5" /> {w}
                </p>
              ))}
            </div>
          )}

          <div className="space-y-1 text-xs text-slate-600 dark:text-slate-300">
            {analysis.suggestions.map((s, i) => (
              <p key={i} className="flex items-center gap-1.5">
                {analysis.readabilityScore >= 85 ? (
                  <Sparkles className="w-3.5 h-3.5 text-emerald-500 shrink-0" />
                ) : (
                  <CheckCircle2 className="w-3.5 h-3.5 text-purple-500 shrink-0" />
                )}
                <span>{s}</span>
              </p>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
