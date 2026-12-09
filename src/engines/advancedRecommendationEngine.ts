import { CareerMatchScore, LearningResource, UserProfile } from '../types';
import { CareerEngineService } from '../services/careerEngine';
import { ResourceService } from '../services/resourceService';
import { SkillGapEngineService } from '../services/skillGapEngine';

export interface NextBestAction {
  priority: 1 | 2 | 3;
  type: 'Skill' | 'Project' | 'Certification' | 'Interview';
  title: string;
  reason: string;
  actionUrl: string;
}

export interface HybridRecommendationBundle {
  diversifiedCareers: CareerMatchScore[];
  priorityResources: LearningResource[];
  nextBestActions: NextBestAction[];
}

export class AdvancedRecommendationEngine {
  /**
   * Produces a diversity-reranked career feed, language-tailored resources, and prioritized next actions.
   */
  public generateRecommendations(profile: UserProfile, limit: number = 6): HybridRecommendationBundle {
    const rawMatches = CareerEngineService.calculateAllMatches(profile);
    const diversifiedCareers = this.diversityRerank(rawMatches, limit);

    const targetId = profile.targetCareerId || diversifiedCareers[0]?.careerId || 'data-analyst';
    const gap = SkillGapEngineService.analyzeSkillGap(profile, targetId);

    const prioritySkills = gap.learnNextPriority.slice(0, 3).map(p => p.skillName);
    const seenIds = new Set<string>();
    const priorityResources: LearningResource[] = [];

    for (const skill of prioritySkills) {
      const recs = ResourceService.getRecommendationsForSkill(skill, profile.preferredLanguage);
      for (const r of recs) {
        if (!seenIds.has(r.id)) {
          seenIds.add(r.id);
          priorityResources.push(r);
        }
        if (priorityResources.length >= 6) break;
      }
      if (priorityResources.length >= 6) break;
    }

    const nextBestActions = this.deriveNextActions(profile, gap.missingSkills[0]?.name);

    return {
      diversifiedCareers,
      priorityResources,
      nextBestActions,
    };
  }

  /**
   * Applies category-diversity penalty so top results expose complementary career domains instead of duplicates.
   */
  private diversityRerank(matches: CareerMatchScore[], limit: number): CareerMatchScore[] {
    const selected: CareerMatchScore[] = [];
    const categoryCounts = new Map<string, number>();
    const remaining = [...matches];

    while (selected.length < limit && remaining.length > 0) {
      let bestIdx = 0;
      let bestAdjustedScore = -Infinity;

      for (let i = 0; i < remaining.length; i++) {
        const candidate = remaining[i];
        const count = categoryCounts.get(candidate.category) || 0;
        const adjusted = candidate.matchPercentage - count * 7;
        if (adjusted > bestAdjustedScore) {
          bestAdjustedScore = adjusted;
          bestIdx = i;
        }
      }

      const [chosen] = remaining.splice(bestIdx, 1);
      selected.push(chosen);
      categoryCounts.set(chosen.category, (categoryCounts.get(chosen.category) || 0) + 1);
    }

    return selected;
  }

  private deriveNextActions(profile: UserProfile, topMissingSkill?: string): NextBestAction[] {
    const actions: NextBestAction[] = [];

    if (topMissingSkill) {
      actions.push({
        priority: 1,
        type: 'Skill',
        title: `Bridge core gap: ${topMissingSkill}`,
        reason: `Highest-weighted missing skill for your target career.`,
        actionUrl: '/resources',
      });
    }

    if ((profile.completedProjectIds?.length || 0) < 2) {
      actions.push({
        priority: 2,
        type: 'Project',
        title: 'Ship a verified portfolio project',
        reason: 'Two portfolio projects unlock full project readiness points.',
        actionUrl: '/projects',
      });
    }

    if ((profile.completedInterviewQuestionIds?.length || 0) < 5) {
      actions.push({
        priority: 3,
        type: 'Interview',
        title: 'Complete 5 mock interview drills',
        reason: 'Builds fluency in STAR behavioral and role-specific technical questions.',
        actionUrl: '/interview-prep',
      });
    }

    return actions;
  }
}

export const advancedRecommendationEngineInstance = new AdvancedRecommendationEngine();
