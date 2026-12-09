import { Career, UserProfile } from '../types';
import { CAREERS } from '../data/careers';
import { CareerEngineService } from '../services/careerEngine';
import { SkillGapEngineService } from '../services/skillGapEngine';

export interface CareerHopStep {
  stepOrder: number;
  careerId: string;
  roleTitle: string;
  estimatedMonths: number;
  requiredBridgeSkills: string[];
  expectedReadinessAfterHop: number;
}

export interface OptimizedCareerTrajectory {
  targetCareerId: string;
  targetCareerTitle: string;
  compatibilityScore: number;
  currentReadiness: number;
  totalTransitionMonths: number;
  roiEfficiencyScore: number; // Higher = faster transition + higher market demand
  hops: CareerHopStep[];
}

export class CareerPathOptimizer {
  /**
   * Finds optimal stepping-stone career trajectories from the user's current capabilities to a target career.
   */
  public optimizeTrajectory(profile: UserProfile, targetCareerId: string): OptimizedCareerTrajectory {
    const targetCareer = CAREERS.find(c => c.id === targetCareerId) || CAREERS[0];
    const targetMatch = CareerEngineService.evaluateCareerMatch(profile, targetCareer);
    const targetGap = SkillGapEngineService.analyzeSkillGap(profile, targetCareer.id);

    const hops: CareerHopStep[] = [];
    let totalMonths = 0;

    // If readiness is below 55% and target is challenging/high difficulty, recommend an Entry stepping stone in same/adjacent category
    if (targetMatch.readinessPercentage < 55 && (targetCareer.difficulty === 'Challenging' || targetCareer.difficulty === 'High')) {
      const bridgeCandidate = this.findBestBridgeCareer(profile, targetCareer);
      if (bridgeCandidate) {
        const bridgeGap = SkillGapEngineService.analyzeSkillGap(profile, bridgeCandidate.id);
        const bridgeMonths = Math.max(2, Math.min(5, bridgeGap.missingSkills.length + 1));
        totalMonths += bridgeMonths;

        hops.push({
          stepOrder: 1,
          careerId: bridgeCandidate.id,
          roleTitle: `${bridgeCandidate.title} (Stepping Stone)`,
          estimatedMonths: bridgeMonths,
          requiredBridgeSkills: bridgeGap.missingSkills.slice(0, 3).map(s => s.name),
          expectedReadinessAfterHop: 78,
        });
      }
    }

    const finalHopMonths = Math.max(
      2,
      Math.min(10, Math.ceil(targetGap.missingSkills.length * 1.2 + targetGap.developingSkills.length * 0.6))
    );
    totalMonths += finalHopMonths;

    hops.push({
      stepOrder: hops.length + 1,
      careerId: targetCareer.id,
      roleTitle: targetCareer.title,
      estimatedMonths: finalHopMonths,
      requiredBridgeSkills: targetGap.missingSkills.slice(0, 4).map(s => s.name),
      expectedReadinessAfterHop: Math.min(95, Math.max(82, targetMatch.readinessPercentage + 35)),
    });

    const demandFactor = targetCareer.marketDemand === 'Explosive' ? 1.3 : targetCareer.marketDemand === 'Very High' ? 1.15 : 1.0;
    const roiEfficiencyScore = Math.min(
      99,
      Math.round(((targetMatch.matchPercentage * demandFactor) / Math.max(2, totalMonths)) * 4.2)
    );

    return {
      targetCareerId: targetCareer.id,
      targetCareerTitle: targetCareer.title,
      compatibilityScore: targetMatch.matchPercentage,
      currentReadiness: targetMatch.readinessPercentage,
      totalTransitionMonths: totalMonths,
      roiEfficiencyScore,
      hops,
    };
  }

  /**
   * Ranks top candidate trajectories sorted by ROI efficiency.
   */
  public rankOptimalPaths(profile: UserProfile, candidateCareerIds?: string[]): OptimizedCareerTrajectory[] {
    const ids = candidateCareerIds && candidateCareerIds.length > 0
      ? candidateCareerIds
      : CAREERS.slice(0, 8).map(c => c.id);

    return ids
      .map(id => this.optimizeTrajectory(profile, id))
      .sort((a, b) => b.roiEfficiencyScore - a.roiEfficiencyScore);
  }

  private findBestBridgeCareer(profile: UserProfile, target: Career): Career | undefined {
    const candidates = CAREERS.filter(
      c => c.id !== target.id && (c.difficulty === 'Entry' || c.difficulty === 'Moderate')
    );

    const sameCategory = candidates.filter(c => c.category === target.category);
    const pool = sameCategory.length > 0 ? sameCategory : candidates;
    if (pool.length === 0) return undefined;

    const scored = CareerEngineService.calculateAllMatches(profile, pool);
    const bestId = scored[0]?.careerId;
    return pool.find(c => c.id === bestId);
  }
}

export const careerPathOptimizerInstance = new CareerPathOptimizer();
