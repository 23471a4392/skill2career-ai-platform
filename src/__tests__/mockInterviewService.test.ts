// @vitest-environment jsdom
import { describe, it, expect, beforeEach } from 'vitest';
import { MockInterviewService } from '../services/mockInterviewService';

describe('MockInterviewService', () => {
  const service = new MockInterviewService();

  beforeEach(() => {
    service.clearSessions();
  });

  it('creates career-filtered interview sessions and evaluates concept coverage', () => {
    const questions = service.createSessionQuestions('data-analyst', 3);
    expect(questions.length).toBeGreaterThan(0);

    const first = questions[0];
    const emptyEval = service.evaluateWrittenAnswer(first, '');
    const strongEval = service.evaluateWrittenAnswer(
      first,
      `${first.answerSummary} Furthermore in ${first.skillTopic}, this ensures high scalability and clean execution.`
    );

    expect(emptyEval.keywordCoveragePct).toBe(0);
    expect(strongEval.keywordCoveragePct).toBeGreaterThanOrEqual(80);
  });

  it('finalizes and persists mock interview sessions in localStorage', () => {
    const questions = service.createSessionQuestions('frontend-developer', 2);
    const answers: Record<string, string> = {};
    questions.forEach(q => {
      answers[q.id] = q.answerSummary;
    });

    const session = service.finalizeSession('frontend-developer', questions, answers);
    expect(session.evaluations).toHaveLength(questions.length);
    expect(session.averageScorePct).toBeGreaterThan(50);

    const saved = service.getPastSessions();
    expect(saved).toHaveLength(1);
    expect(saved[0].sessionId).toBe(session.sessionId);
  });
});
