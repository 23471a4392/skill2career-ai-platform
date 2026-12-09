import React, { useState } from 'react';
import { ClipboardCheck, CheckCircle2, XCircle, RotateCcw, Award, History } from 'lucide-react';
import { ALL_DIAGNOSTIC_ASSESSMENTS } from '../data/skillAssessments/assessmentRegistry';
import { AssessmentEvaluationService, AssessmentAttemptResult } from '../services/assessmentEvaluationService';
import { Breadcrumbs } from '../components/common/Breadcrumbs';
import { Button } from '../components/common/Button';
import { Badge } from '../components/common/Badge';

const evaluationService = new AssessmentEvaluationService();

export const SkillAssessmentPage: React.FC = () => {
  const [selectedId, setSelectedId] = useState<string>(ALL_DIAGNOSTIC_ASSESSMENTS[0].assessmentId);
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [result, setResult] = useState<AssessmentAttemptResult | null>(null);
  const [history, setHistory] = useState<AssessmentAttemptResult[]>(() => evaluationService.getHistory());

  const activeAssessment =
    ALL_DIAGNOSTIC_ASSESSMENTS.find(a => a.assessmentId === selectedId) || ALL_DIAGNOSTIC_ASSESSMENTS[0];

  const questionsSlice = activeAssessment.questions.slice(0, 10);
  const answeredCount = questionsSlice.filter(q => answers[q.questionId] !== undefined).length;

  const handleSelectAssessment = (id: string) => {
    setSelectedId(id);
    setAnswers({});
    setResult(null);
  };

  const handleSubmit = () => {
    const evalResult = evaluationService.evaluateAttempt(activeAssessment.assessmentId, answers);
    setResult(evalResult);
    setHistory(evaluationService.getHistory());
  };

  const handleReset = () => {
    setAnswers({});
    setResult(null);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6 relative z-10">
      <Breadcrumbs items={[{ label: 'Practice' }, { label: 'Diagnostic Skill Assessments' }]} />

      <div className="p-6 rounded-3xl dark:bg-slate-900 bg-white border dark:border-slate-800 border-slate-200 shadow-md flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div className="space-y-1">
          <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-purple-600 dark:text-purple-400">
            <ClipboardCheck className="w-4 h-4" />
            <span>Competency Verification</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-black text-slate-900 dark:text-white">
            Skill Diagnostic Assessments
          </h1>
          <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400">
            Test your real technical mastery across 8 engineering domains and get weighted proficiency recommendations.
          </p>
        </div>

        <div className="flex flex-wrap gap-2">
          {ALL_DIAGNOSTIC_ASSESSMENTS.map(a => (
            <button
              key={a.assessmentId}
              type="button"
              onClick={() => handleSelectAssessment(a.assessmentId)}
              className={`px-3 py-1.5 rounded-xl text-xs font-bold transition border ${
                a.assessmentId === activeAssessment.assessmentId
                  ? 'bg-purple-600 text-white border-purple-500 shadow-sm'
                  : 'dark:bg-slate-950 bg-slate-50 text-slate-700 dark:text-slate-300 dark:border-slate-800 border-slate-200 hover:border-purple-400'
              }`}
            >
              {a.skillKey.toUpperCase()}
            </button>
          ))}
        </div>
      </div>

      {result && (
        <div
          role="region"
          aria-label="Assessment Result"
          className="p-6 rounded-3xl dark:bg-slate-900 bg-white border-2 dark:border-purple-500/40 border-purple-300 shadow-lg space-y-4"
        >
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <div className="p-3 rounded-2xl bg-purple-500/15 text-purple-500">
                <Award className="w-7 h-7" />
              </div>
              <div>
                <h2 className="text-xl font-black text-slate-900 dark:text-white">
                  Score: {result.percentageScore}% — {result.recommendedProficiency}
                </h2>
                <p className="text-xs text-slate-600 dark:text-slate-400">
                  {result.passed ? 'Passed benchmark threshold!' : `Target passing threshold is ${activeAssessment.passingScorePercentage}%. Review topics below and retry.`}
                </p>
              </div>
            </div>

            <Button variant="secondary" size="sm" onClick={handleReset} leftIcon={<RotateCcw className="w-4 h-4" />}>
              Retake Diagnostic
            </Button>
          </div>

          {result.weakTopics.length > 0 && (
            <div className="pt-2 border-t dark:border-slate-800 border-slate-200 flex flex-wrap items-center gap-2">
              <span className="text-xs font-bold text-slate-700 dark:text-slate-300">Focus Topics:</span>
              {result.weakTopics.slice(0, 5).map(t => (
                <Badge key={t} variant="amber" size="sm">{t}</Badge>
              ))}
            </div>
          )}
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-8 space-y-4">
          <div className="flex items-center justify-between px-1">
            <h2 className="text-base font-bold text-slate-900 dark:text-white">{activeAssessment.title}</h2>
            <span className="text-xs font-semibold text-slate-500 dark:text-slate-400">
              Answered {answeredCount} / {questionsSlice.length}
            </span>
          </div>

          {questionsSlice.map((q, idx) => {
            const picked = answers[q.questionId];
            return (
              <div
                key={q.questionId}
                className="p-5 rounded-2xl dark:bg-slate-900 bg-white border dark:border-slate-800 border-slate-200 space-y-3"
              >
                <div className="flex items-start justify-between gap-3">
                  <p className="text-sm font-bold text-slate-900 dark:text-white">
                    {idx + 1}. {q.prompt}
                  </p>
                  <Badge variant="purple" size="sm">{q.skillLevel}</Badge>
                </div>

                <div className="grid grid-cols-1 gap-2">
                  {q.options.map((opt, optIdx) => {
                    const isSelected = picked === optIdx;
                    const showOutcome = result !== null;
                    const isCorrectOpt = optIdx === q.correctOptionIndex;

                    return (
                      <button
                        key={optIdx}
                        type="button"
                        disabled={showOutcome}
                        onClick={() => setAnswers(prev => ({ ...prev, [q.questionId]: optIdx }))}
                        className={`p-3 rounded-xl text-left text-xs font-medium border transition flex items-center justify-between gap-2 ${
                          showOutcome && isCorrectOpt
                            ? 'bg-emerald-500/15 border-emerald-500 text-emerald-700 dark:text-emerald-300'
                            : showOutcome && isSelected && !isCorrectOpt
                              ? 'bg-rose-500/15 border-rose-500 text-rose-700 dark:text-rose-300'
                              : isSelected
                                ? 'dark:bg-purple-600/20 bg-purple-50 border-purple-500 text-purple-800 dark:text-purple-200 font-bold'
                                : 'dark:bg-slate-950 bg-slate-50 dark:border-slate-800 border-slate-200 text-slate-700 dark:text-slate-300 hover:border-purple-400'
                        }`}
                      >
                        <span>{opt}</span>
                        {showOutcome && isCorrectOpt && <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" />}
                        {showOutcome && isSelected && !isCorrectOpt && <XCircle className="w-4 h-4 text-rose-500 shrink-0" />}
                      </button>
                    );
                  })}
                </div>

                {result && (
                  <p className="text-[11px] text-slate-600 dark:text-slate-400 bg-slate-50 dark:bg-slate-950 p-3 rounded-xl border dark:border-slate-800 border-slate-200">
                    <strong>Explanation:</strong> {q.explanation}
                  </p>
                )}
              </div>
            );
          })}

          {!result && (
            <div className="flex justify-end">
              <Button variant="primary" size="lg" onClick={handleSubmit}>
                Submit Assessment ({answeredCount}/{questionsSlice.length})
              </Button>
            </div>
          )}
        </div>

        {/* Right: Recent History */}
        <div className="lg:col-span-4 space-y-4">
          <div className="p-5 rounded-3xl dark:bg-slate-900 bg-white border dark:border-slate-800 border-slate-200 space-y-3">
            <h3 className="text-sm font-bold text-slate-900 dark:text-white flex items-center gap-2">
              <History className="w-4 h-4 text-purple-500" />
              Recent Attempts
            </h3>
            {history.length === 0 ? (
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Complete any diagnostic quiz to record your proficiency milestones here.
              </p>
            ) : (
              <div className="space-y-2.5">
                {history.slice(0, 6).map(item => (
                  <div
                    key={item.attemptId}
                    className="p-3 rounded-xl dark:bg-slate-950 bg-slate-50 border dark:border-slate-800 border-slate-200 flex items-center justify-between gap-2"
                  >
                    <div className="min-w-0">
                      <p className="text-xs font-bold text-slate-800 dark:text-slate-100 truncate">
                        {item.assessmentTitle}
                      </p>
                      <p className="text-[11px] text-slate-500 dark:text-slate-400">
                        {item.recommendedProficiency}
                      </p>
                    </div>
                    <Badge variant={item.passed ? 'emerald' : 'amber'} size="sm">
                      {item.percentageScore}%
                    </Badge>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
