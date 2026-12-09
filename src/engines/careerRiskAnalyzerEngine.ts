import { Career, UserProfile } from '../types';
import { CAREERS } from '../data/careers';

export interface CareerRiskReport {
  careerId: string;
  careerTitle: string;
  automationResilienceScore: number; // 0-100 (Higher = safer from automation)
  marketStabilityScore: number;      // 0-100
  skillConcentrationRisk: 'Low' | 'Moderate' | 'High';
  estimatedSkillHalfLifeYears: number;
  overallRiskLevel: 'Low Risk' | 'Balanced' | 'Elevated Risk';
  mitigationActions: string[];
}

const HIGH_RESILIENCE_CATEGORIES = new Set(['AI/ML', 'Cybersecurity', 'Cloud & DevOps', 'Product & Management']);

export class CareerRiskAnalyzerEngine {
  /**
   * Evaluates long-term automation resilience, market stability, and skill diversification risk.
   */
  public analyzeRisk(profile: UserProfile, careerId: string): CareerRiskReport {
    const career: Career = CAREERS.find(c => c.id === careerId) || CAREERS[0];

    const isHighResilience = HIGH_RESILIENCE_CATEGORIES.has(career.category);
    const hasArchitectureOrStrategy = career.primarySkills.some(s =>
      /architecture|design|ai|machine learning|security|leadership|communication/i.test(s.skillName)
    );

    const automationResilienceScore = Math.min(
      96,
      (isHighResilience ? 80 : 66) + (hasArchitectureOrStrategy ? 12 : 4)
    );

    const demandScoreMap: Record<Career['marketDemand'], number> = {
      Explosive: 95,
      'Very High': 88,
      High: 78,
      Moderate: 64,
    };
    const marketStabilityScore = demandScoreMap[career.marketDemand] ?? 75;

    const distinctSkillCategories = new Set(profile.skills.map(s => s.category));
    const skillConcentrationRisk: CareerRiskReport['skillConcentrationRisk'] =
      distinctSkillCategories.size >= 3 && profile.skills.length >= 5
        ? 'Low'
        : profile.skills.length >= 3
          ? 'Moderate'
          : 'High';

    const estimatedSkillHalfLifeYears =
      career.category === 'AI/ML' || career.category === 'Software Development' ? 3.2 : 4.8;

    const compositeSafety =
      automationResilienceScore * 0.45 +
      marketStabilityScore * 0.35 +
      (skillConcentrationRisk === 'Low' ? 90 : skillConcentrationRisk === 'Moderate' ? 65 : 35) * 0.20;

    const overallRiskLevel: CareerRiskReport['overallRiskLevel'] =
      compositeSafety >= 78 ? 'Low Risk' : compositeSafety >= 62 ? 'Balanced' : 'Elevated Risk';

    const mitigationActions = this.buildMitigations(career, skillConcentrationRisk, automationResilienceScore);

    return {
      careerId: career.id,
      careerTitle: career.title,
      automationResilienceScore,
      marketStabilityScore,
      skillConcentrationRisk,
      estimatedSkillHalfLifeYears,
      overallRiskLevel,
      mitigationActions,
    };
  }

  private buildMitigations(
    career: Career,
    concentrationRisk: CareerRiskReport['skillConcentrationRisk'],
    resilienceScore: number
  ): string[] {
    const actions: string[] = [];

    if (concentrationRisk !== 'Low') {
      actions.push('Diversify your skillset across at least 3 domains (e.g., pair core coding with Cloud/SQL and Communication).');
    }
    if (resilienceScore < 85) {
      actions.push(`Focus on system design, stakeholder storytelling, and AI-assisted workflows within ${career.title}.`);
    }
    actions.push(`Refresh core ${career.category} tooling every ${career.category === 'AI/ML' ? '12' : '18'} months via hands-on projects.`);

    return actions;
  }
}

export const careerRiskAnalyzerEngineInstance = new CareerRiskAnalyzerEngine();
