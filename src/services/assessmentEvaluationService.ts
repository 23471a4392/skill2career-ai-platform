import { ALL_DIAGNOSTIC_ASSESSMENTS } from '../data/skillAssessments/assessmentRegistry';
import type { DiagnosticAssessment } from '../data/skillAssessments/dsaSkillAssessment';
import { SkillProficiency } from '../types';
import { safeJsonParse } from '../utils/security';

const ASSESSMENT_HISTORY_KEY = 'skill2career_assessment_history_v1';

export interface AssessmentAttemptResult {
  attemptId: string;
  assessmentId: string;
  assessmentTitle: string;
  skillKey: string;
  earnedWeight: number;
  totalWeight: number;
  percentageScore: number;
  passed: boolean;
  recommendedProficiency: SkillProficiency;
  weakTopics: string[];
  completedAt: string;
}

export class AssessmentEvaluationService {
  /**
   * Evaluates user answers against weighted assessment rubric and returns proficiency tier.
   */
  public evaluateAttempt(
    assessmentId: string,
    selectedAnswers: Record<string, number>
  ): AssessmentAttemptResult {
    const assessment: DiagnosticAssessment =
      ALL_DIAGNOSTIC_ASSESSMENTS.find(a => a.assessmentId === assessmentId) || ALL_DIAGNOSTIC_ASSESSMENTS[0];

    let earnedWeight = 0;
    let totalWeight = 0;
    const weakTopicSet = new Set<string>();

    for (const q of assessment.questions) {
      const weight = q.weight || 1;
      totalWeight += weight;

      const userChoice = selectedAnswers[q.questionId];
      if (userChoice === q.correctOptionIndex) {
        earnedWeight += weight;
      } else {
        weakTopicSet.add(q.relatedCurriculumTopic);
      }
    }

    const percentageScore = totalWeight > 0 ? Math.round((earnedWeight / totalWeight) * 100) : 0;
    const passed = percentageScore >= assessment.passingScorePercentage;

    const result: AssessmentAttemptResult = {
      attemptId: `att-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
      assessmentId: assessment.assessmentId,
      assessmentTitle: assessment.title,
      skillKey: assessment.skillKey,
      earnedWeight,
      totalWeight,
      percentageScore,
      passed,
      recommendedProficiency: this.mapScoreToProficiency(percentageScore),
      weakTopics: Array.from(weakTopicSet),
      completedAt: new Date().toISOString(),
    };

    this.saveAttempt(result);
    return result;
  }

  public getHistory(): AssessmentAttemptResult[] {
    try {
      const raw = localStorage.getItem(ASSESSMENT_HISTORY_KEY);
      const parsed = safeJsonParse<AssessmentAttemptResult[]>(raw, []);
      return Array.isArray(parsed) ? parsed : [];
    } catch {
      return [];
    }
  }

  public clearHistory(): void {
    try {
      localStorage.removeItem(ASSESSMENT_HISTORY_KEY);
    } catch {
      // ignore
    }
  }

  private saveAttempt(result: AssessmentAttemptResult): void {
    try {
      const existing = this.getHistory();
      const updated = [result, ...existing].slice(0, 30);
      localStorage.setItem(ASSESSMENT_HISTORY_KEY, JSON.stringify(updated));
    } catch {
      // ignore storage quota errors
    }
  }

  private mapScoreToProficiency(score: number): SkillProficiency {
    if (score >= 90) return 'Expert';
    if (score >= 75) return 'Advanced';
    if (score >= 55) return 'Intermediate';
    if (score >= 25) return 'Beginner';
    return 'Never Used';
  }
}

export const assessmentEvaluationServiceInstance = new AssessmentEvaluationService();
