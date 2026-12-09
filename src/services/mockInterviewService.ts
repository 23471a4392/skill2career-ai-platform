import { InterviewQuestion } from '../types';
import { INTERVIEW_QUESTIONS } from '../data/interviewQuestions';
import { safeJsonParse } from '../utils/security';

const MOCK_SESSION_KEY = 'skill2career_mock_interview_sessions_v1';

export interface MockAnswerEvaluation {
  questionId: string;
  keywordCoveragePct: number;
  matchedConcepts: string[];
  missedConcepts: string[];
  feedback: string;
}

export interface MockInterviewSession {
  sessionId: string;
  careerId: string;
  questions: InterviewQuestion[];
  startedAt: string;
  completedAt?: string;
  averageScorePct: number;
  evaluations: MockAnswerEvaluation[];
}

const STOP_WORDS = new Set([
  'about', 'above', 'after', 'again', 'against', 'because', 'between', 'could',
  'should', 'their', 'there', 'these', 'those', 'through', 'under', 'using',
  'where', 'which', 'while', 'would', 'with', 'from', 'that', 'this', 'have',
]);

export class MockInterviewService {
  /**
   * Builds a curated set of mock interview questions filtered by career and optional difficulty.
   */
  public createSessionQuestions(
    careerId: string,
    count: number = 5,
    difficulty?: InterviewQuestion['difficulty']
  ): InterviewQuestion[] {
    let pool = INTERVIEW_QUESTIONS.filter(q => q.careerId === careerId);
    if (pool.length === 0) {
      pool = INTERVIEW_QUESTIONS;
    }
    if (difficulty) {
      const byDiff = pool.filter(q => q.difficulty === difficulty);
      if (byDiff.length > 0) pool = byDiff;
    }
    return pool.slice(0, Math.max(1, count));
  }

  /**
   * Scores a candidate's text answer against core concepts extracted from the reference summary.
   */
  public evaluateWrittenAnswer(question: InterviewQuestion, candidateAnswer: string): MockAnswerEvaluation {
    const referenceText = `${question.answerSummary} ${question.skillTopic}`.toLowerCase();
    const keyTerms = Array.from(
      new Set(
        referenceText
          .split(/[^a-z0-9+#]+/)
          .filter(w => w.length >= 4 && !STOP_WORDS.has(w))
      )
    ).slice(0, 8);

    const normalizedAnswer = (candidateAnswer || '').toLowerCase();
    const matchedConcepts = keyTerms.filter(term => normalizedAnswer.includes(term));
    const missedConcepts = keyTerms.filter(term => !normalizedAnswer.includes(term));

    const lengthBonus = normalizedAnswer.trim().length >= 80 ? 15 : 0;
    const rawCoverage = keyTerms.length > 0 ? Math.round((matchedConcepts.length / keyTerms.length) * 85) : 50;
    const keywordCoveragePct = normalizedAnswer.trim().length === 0 ? 0 : Math.min(100, rawCoverage + lengthBonus);

    const feedback =
      keywordCoveragePct >= 75
        ? 'Strong technical articulation covering key architectural concepts.'
        : keywordCoveragePct >= 45
          ? `Solid start. Strengthen your explanation by discussing: ${missedConcepts.slice(0, 3).join(', ')}.`
          : `Answer is too brief or missing core terminology. Review: ${missedConcepts.slice(0, 4).join(', ')}.`;

    return {
      questionId: question.id,
      keywordCoveragePct,
      matchedConcepts,
      missedConcepts,
      feedback,
    };
  }

  public finalizeSession(
    careerId: string,
    questions: InterviewQuestion[],
    answersById: Record<string, string>
  ): MockInterviewSession {
    const evaluations = questions.map(q => this.evaluateWrittenAnswer(q, answersById[q.id] || ''));
    const averageScorePct =
      evaluations.length > 0
        ? Math.round(evaluations.reduce((s, e) => s + e.keywordCoveragePct, 0) / evaluations.length)
        : 0;

    const session: MockInterviewSession = {
      sessionId: `mock-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
      careerId,
      questions,
      startedAt: new Date().toISOString(),
      completedAt: new Date().toISOString(),
      averageScorePct,
      evaluations,
    };

    this.saveSession(session);
    return session;
  }

  public getPastSessions(): MockInterviewSession[] {
    try {
      const raw = localStorage.getItem(MOCK_SESSION_KEY);
      const parsed = safeJsonParse<MockInterviewSession[]>(raw, []);
      return Array.isArray(parsed) ? parsed : [];
    } catch {
      return [];
    }
  }

  public clearSessions(): void {
    try {
      localStorage.removeItem(MOCK_SESSION_KEY);
    } catch {
      // ignore
    }
  }

  private saveSession(session: MockInterviewSession): void {
    try {
      const updated = [session, ...this.getPastSessions()].slice(0, 20);
      localStorage.setItem(MOCK_SESSION_KEY, JSON.stringify(updated));
    } catch {
      // ignore
    }
  }
}

export const mockInterviewServiceInstance = new MockInterviewService();
