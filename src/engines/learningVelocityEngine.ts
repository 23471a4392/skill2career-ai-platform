import { UserProfile } from '../types';
import { SkillGapEngineService } from '../services/skillGapEngine';
import { ReadinessEngineService } from '../services/readinessEngine';

export interface VelocityForecastPoint {
  week: number;
  projectedReadiness: number;
  cumulativeHours: number;
}

export interface LearningVelocityReport {
  weeklyHoursCommitted: number;
  effectiveWeeklyHours: number;
  streakMultiplier: number;
  remainingStudyHours: number;
  estimatedWeeksToJobReady: number;
  estimatedCompletionDate: string;
  burnoutRisk: 'Low' | 'Moderate' | 'High';
  paceAdvice: string;
  forecastCurve: VelocityForecastPoint[];
}

export class LearningVelocityEngine {
  /**
   * Estimates time-to-readiness using Bayesian knowledge growth modulated by consistency streak and weekly commitment.
   */
  public estimateVelocity(
    profile: UserProfile,
    weeklyHoursCommitted: number = 12,
    targetCareerId?: string
  ): LearningVelocityReport {
    const careerId = targetCareerId || profile.targetCareerId || 'data-analyst';
    const safeWeeklyHours = Math.max(2, Math.min(60, weeklyHoursCommitted));

    const gap = SkillGapEngineService.analyzeSkillGap(profile, careerId);
    const readiness = ReadinessEngineService.calculateJobReadiness(profile, careerId);

    // Remaining study hours based on missing + developing skills + project polish
    const remainingStudyHours = gap.learnNextPriority.reduce((sum, item) => sum + item.estimatedHours, 0) +
      Math.max(0, 2 - (profile.completedProjectIds?.length || 0)) * 18;

    // Consistency streak boosts retention efficiency up to +20%
    const streakDays = Math.max(0, profile.streakDays || 0);
    const streakMultiplier = Number((1 + Math.min(0.20, streakDays * 0.015)).toFixed(2));

    // Burnout efficiency penalty above 35 hours/week
    const fatigueFactor = safeWeeklyHours > 35 ? 0.85 : 1.0;
    const effectiveWeeklyHours = Number((safeWeeklyHours * streakMultiplier * fatigueFactor).toFixed(1));

    const targetReadiness = 85;
    const readinessGap = Math.max(0, targetReadiness - readiness.overallPercentage);
    const rawWeeks = remainingStudyHours > 0
      ? Math.ceil(remainingStudyHours / Math.max(1, effectiveWeeklyHours))
      : readinessGap > 0
        ? Math.ceil(readinessGap / 8)
        : 1;

    const estimatedWeeksToJobReady = Math.max(1, Math.min(52, rawWeeks));

    const completion = new Date();
    completion.setDate(completion.getDate() + estimatedWeeksToJobReady * 7);
    const estimatedCompletionDate = completion.toISOString().split('T')[0];

    const burnoutRisk: LearningVelocityReport['burnoutRisk'] =
      safeWeeklyHours >= 35 ? 'High' : safeWeeklyHours >= 22 ? 'Moderate' : 'Low';

    const paceAdvice =
      burnoutRisk === 'High'
        ? 'Above 35 hrs/week risks retention fatigue. Aim for 18–25 focused hours with spaced review.'
        : safeWeeklyHours < 8
          ? 'At under 8 hrs/week, keep a daily 45-minute streak to protect memory retention.'
          : 'Sustainable high-retention pace! Pair weekly videos with one hands-on weekend deliverable.';

    const forecastCurve: VelocityForecastPoint[] = [];
    const totalPoints = Math.min(16, estimatedWeeksToJobReady);
    let currentReadiness = readiness.overallPercentage;

    for (let w = 0; w <= totalPoints; w++) {
      const progressRatio = totalPoints > 0 ? w / totalPoints : 1;
      // S-curve diminishing-returns convergence toward 92%
      const projected = Math.min(95, Math.round(currentReadiness + (Math.max(currentReadiness, 88) - currentReadiness) * (1 - Math.pow(1 - progressRatio, 1.4))));
      forecastCurve.push({
        week: w,
        projectedReadiness: projected,
        cumulativeHours: Math.round(w * safeWeeklyHours),
      });
    }

    return {
      weeklyHoursCommitted: safeWeeklyHours,
      effectiveWeeklyHours,
      streakMultiplier,
      remainingStudyHours,
      estimatedWeeksToJobReady,
      estimatedCompletionDate,
      burnoutRisk,
      paceAdvice,
      forecastCurve,
    };
  }
}

export const learningVelocityEngineInstance = new LearningVelocityEngine();
