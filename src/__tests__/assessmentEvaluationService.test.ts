// @vitest-environment jsdom
import { describe, it, expect, beforeEach } from 'vitest';
import { AssessmentEvaluationService } from '../services/assessmentEvaluationService';
import { dsaSkillAssessment } from '../data/skillAssessments/dsaSkillAssessment';

describe('AssessmentEvaluationService', () => {
  const service = new AssessmentEvaluationService();

  beforeEach(() => {
    service.clearHistory();
  });

  it('grades perfect responses as Expert and persists attempt history', () => {
    const answers: Record<string, number> = {};
    dsaSkillAssessment.questions.forEach(q => {
      answers[q.questionId] = q.correctOptionIndex;
    });

    const result = service.evaluateAttempt(dsaSkillAssessment.assessmentId, answers);
    expect(result.percentageScore).toBe(100);
    expect(result.passed).toBe(true);
    expect(result.recommendedProficiency).toBe('Expert');
    expect(result.weakTopics).toHaveLength(0);

    const history = service.getHistory();
    expect(history).toHaveLength(1);
    expect(history[0].attemptId).toBe(result.attemptId);
  });

  it('identifies weak curriculum topics and lowers proficiency on incorrect answers', () => {
    const result = service.evaluateAttempt(dsaSkillAssessment.assessmentId, {
      [dsaSkillAssessment.questions[0].questionId]: (dsaSkillAssessment.questions[0].correctOptionIndex + 1) % 4,
    });

    expect(result.percentageScore).toBe(0);
    expect(result.passed).toBe(false);
    expect(result.recommendedProficiency).toBe('Never Used');
    expect(result.weakTopics.length).toBeGreaterThan(0);
  });
});
