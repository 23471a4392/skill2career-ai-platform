import { SkillProficiency, UserProfile } from '../types';
import { ReadinessEngineService } from './readinessEngine';

export interface DomainSkillRadarPoint {
  domain: string;
  averageProficiencyPct: number;
  skillCount: number;
}

export interface CohortAnalyticsSummary {
  readinessPercentile: number;
  strongestDomain: string;
  weakestDomain: string;
  domainBreakdown: DomainSkillRadarPoint[];
  completedArtifactsCount: number;
  engagementTier: 'Getting Started' | 'Consistent Builder' | 'High Momentum';
}

const PROFICIENCY_PCT: Record<SkillProficiency, number> = {
  'Never Used': 0,
  'Beginner': 30,
  'Intermediate': 65,
  'Advanced': 88,
  'Expert': 100,
};

const CORE_DOMAINS = [
  'Programming',
  'Data & AI',
  'Cloud & Infrastructure',
  'Frameworks & Tools',
  'Business & Soft Skills',
];

export class AnalyticsIntelligenceService {
  /**
   * Computes domain competency radar points and cohort percentile ranking for a user profile.
   */
  public summarizeUserAnalytics(profile: UserProfile): CohortAnalyticsSummary {
    const readiness = ReadinessEngineService.calculateJobReadiness(profile);
    const domainMap = new Map<string, number[]>();

    CORE_DOMAINS.forEach(d => domainMap.set(d, []));

    for (const skill of profile.skills) {
      const list = domainMap.get(skill.category) ?? [];
      list.push(PROFICIENCY_PCT[skill.proficiency] ?? 0);
      domainMap.set(skill.category, list);
    }

    const domainBreakdown: DomainSkillRadarPoint[] = Array.from(domainMap.entries()).map(([domain, scores]) => ({
      domain,
      skillCount: scores.length,
      averageProficiencyPct:
        scores.length > 0 ? Math.round(scores.reduce((a, b) => a + b, 0) / scores.length) : 0,
    }));

    const sortedDomains = [...domainBreakdown].sort((a, b) => b.averageProficiencyPct - a.averageProficiencyPct);
    const strongestDomain = sortedDomains[0]?.domain || 'Programming';
    const weakestDomain = sortedDomains[sortedDomains.length - 1]?.domain || 'Cloud & Infrastructure';

    const completedArtifactsCount =
      (profile.completedRoadmapTaskIds?.length || 0) +
      (profile.completedProjectIds?.length || 0) +
      (profile.completedCertIds?.length || 0) +
      (profile.completedInterviewQuestionIds?.length || 0);

    const engagementTier: CohortAnalyticsSummary['engagementTier'] =
      completedArtifactsCount >= 8 || profile.streakDays >= 7
        ? 'High Momentum'
        : completedArtifactsCount >= 3 || profile.streakDays >= 3
          ? 'Consistent Builder'
          : 'Getting Started';

    // Estimated cohort percentile from readiness + streak consistency
    const readinessPercentile = Math.min(
      99,
      Math.max(10, Math.round(readiness.overallPercentage * 0.85 + Math.min(14, profile.streakDays * 1.5)))
    );

    return {
      readinessPercentile,
      strongestDomain,
      weakestDomain,
      domainBreakdown,
      completedArtifactsCount,
      engagementTier,
    };
  }
}

export const analyticsIntelligenceServiceInstance = new AnalyticsIntelligenceService();
