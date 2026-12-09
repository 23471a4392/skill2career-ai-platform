import { Career } from '../types';
import { CAREERS } from '../data/careers';

export interface AtsAnalysisReport {
  overallScore: number;
  keywordMatchScore: number;
  actionVerbScore: number;
  quantifiedImpactScore: number;
  structureScore: number;
  matchedKeywords: string[];
  missingEssentialKeywords: string[];
  missingOptionalKeywords: string[];
  detectedSections: string[];
  missingSections: string[];
  detectedActionVerbs: string[];
  metricsCount: number;
  wordCount: number;
  recommendations: string[];
}

const STRONG_ACTION_VERBS = [
  'architected', 'automated', 'built', 'created', 'delivered', 'deployed',
  'designed', 'developed', 'engineered', 'enhanced', 'implemented', 'improved',
  'increased', 'launched', 'led', 'migrated', 'optimized', 'orchestrated',
  'reduced', 'refactored', 'scaled', 'spearheaded', 'streamlined', 'tested',
];

const EXPECTED_SECTIONS = ['summary', 'skills', 'experience', 'projects', 'education'];

export class ResumeAtsEngine {
  /**
   * Analyzes raw resume text against a target career's required skills and ATS best practices.
   */
  public analyzeResume(resumeText: string, targetCareerId: string): AtsAnalysisReport {
    const career: Career = CAREERS.find(c => c.id === targetCareerId) || CAREERS[0];
    const normalized = (resumeText || '').trim();

    if (!normalized) {
      return {
        overallScore: 0,
        keywordMatchScore: 0,
        actionVerbScore: 0,
        quantifiedImpactScore: 0,
        structureScore: 0,
        matchedKeywords: [],
        missingEssentialKeywords: career.primarySkills.filter(s => s.importance === 'Essential').map(s => s.skillName),
        missingOptionalKeywords: career.primarySkills.filter(s => s.importance !== 'Essential').map(s => s.skillName),
        detectedSections: [],
        missingSections: [...EXPECTED_SECTIONS],
        detectedActionVerbs: [],
        metricsCount: 0,
        wordCount: 0,
        recommendations: ['Paste your resume text to receive an ATS compatibility score and keyword gap breakdown.'],
      };
    }

    const lower = normalized.toLowerCase();
    const words = normalized.split(/\s+/).filter(Boolean);
    const wordCount = words.length;

    // 1. Skill & Keyword Match (Weight 45%)
    const matchedKeywords: string[] = [];
    const missingEssentialKeywords: string[] = [];
    const missingOptionalKeywords: string[] = [];

    let totalWeight = 0;
    let earnedWeight = 0;

    for (const req of career.primarySkills) {
      totalWeight += req.weight;
      const tokens = req.skillName
        .toLowerCase()
        .split(/[\s/&()]+/)
        .filter(t => t.length >= 2 && t !== 'and');

      const isMatched =
        lower.includes(req.skillName.toLowerCase()) ||
        (tokens.length > 0 && tokens.some(tok => new RegExp(`\\b${this.escapeRegex(tok)}\\b`, 'i').test(lower)));

      if (isMatched) {
        matchedKeywords.push(req.skillName);
        earnedWeight += req.weight;
      } else if (req.importance === 'Essential') {
        missingEssentialKeywords.push(req.skillName);
      } else {
        missingOptionalKeywords.push(req.skillName);
      }
    }

    const keywordMatchScore = totalWeight > 0 ? Math.round((earnedWeight / totalWeight) * 100) : 0;

    // 2. Action Verbs (Weight 20%)
    const detectedActionVerbs = STRONG_ACTION_VERBS.filter(verb =>
      new RegExp(`\\b${verb}\\b`, 'i').test(lower)
    );
    const actionVerbScore = Math.min(100, Math.round((detectedActionVerbs.length / 6) * 100));

    // 3. Quantified Impact Metrics (Weight 20%)
    const metricMatches = normalized.match(/(\d+(\.\d+)?%|\$\d+[\d,.]*|₹\d+[\d,.]*|\d+x\b|\b\d{2,}\+?\s*(users|requests|ms|hrs|hours|projects|clients|records|rows))/gi) || [];
    const metricsCount = metricMatches.length;
    const quantifiedImpactScore = Math.min(100, Math.round((metricsCount / 4) * 100));

    // 4. Resume Structure Completeness (Weight 15%)
    const detectedSections = EXPECTED_SECTIONS.filter(sec =>
      new RegExp(`\\b${sec}\\b`, 'i').test(lower)
    );
    const missingSections = EXPECTED_SECTIONS.filter(sec => !detectedSections.includes(sec));
    const structureScore = Math.round((detectedSections.length / EXPECTED_SECTIONS.length) * 100);

    // Weighted Composite Score
    const overallScore = Math.round(
      keywordMatchScore * 0.45 +
      actionVerbScore * 0.20 +
      quantifiedImpactScore * 0.20 +
      structureScore * 0.15
    );

    const recommendations = this.buildRecommendations({
      careerTitle: career.title,
      missingEssentialKeywords,
      missingSections,
      detectedActionVerbs,
      metricsCount,
      wordCount,
    });

    return {
      overallScore,
      keywordMatchScore,
      actionVerbScore,
      quantifiedImpactScore,
      structureScore,
      matchedKeywords,
      missingEssentialKeywords,
      missingOptionalKeywords,
      detectedSections,
      missingSections,
      detectedActionVerbs,
      metricsCount,
      wordCount,
      recommendations,
    };
  }

  private buildRecommendations(params: {
    careerTitle: string;
    missingEssentialKeywords: string[];
    missingSections: string[];
    detectedActionVerbs: string[];
    metricsCount: number;
    wordCount: number;
  }): string[] {
    const tips: string[] = [];

    if (params.missingEssentialKeywords.length > 0) {
      tips.push(
        `Add missing essential ${params.careerTitle} keywords: ${params.missingEssentialKeywords.slice(0, 4).join(', ')}.`
      );
    }
    if (params.metricsCount < 3) {
      tips.push('Quantify achievements with measurable metrics (e.g., "Reduced query latency by 40%" or "Processed 50k+ rows").');
    }
    if (params.detectedActionVerbs.length < 4) {
      tips.push('Start bullet points with strong engineering verbs like Architected, Automated, Built, Optimized, or Deployed.');
    }
    if (params.missingSections.length > 0) {
      tips.push(`Include standard ATS section headers: ${params.missingSections.join(', ').toUpperCase()}.`);
    }
    if (params.wordCount < 120) {
      tips.push('Expand project bullet descriptions to provide enough technical depth for ATS parsers (aim for 250–550 words).');
    }
    if (tips.length === 0) {
      tips.push(`Excellent ATS alignment for ${params.careerTitle}! Tailor your top 2 project bullets to match the specific company JD.`);
    }

    return tips;
  }

  private escapeRegex(text: string): string {
    return text.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  }
}

export const resumeAtsEngineInstance = new ResumeAtsEngine();
