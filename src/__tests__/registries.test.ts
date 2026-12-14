import { describe, it, expect } from 'vitest';
import {
  ALL_CURRICULUM_TRACKS,
  getCurriculumByTrackId,
  searchCurriculumTopics,
} from '../data/curriculum/curriculumRegistry';
import { ALL_QUESTION_BANKS, getQuestionBankById } from '../data/questionBank/questionBankRegistry';
import { ALL_COMPANY_GUIDES, getCompanyGuidesByCategory } from '../data/companyGuides/companyGuidesRegistry';
import { ALL_SALARY_BENCHMARKS, getSalaryBenchmarkByRegion } from '../data/salaryBenchmarks/salaryBenchmarkRegistry';
import { ALL_CAREER_SWITCH_BRIDGES } from '../data/careerSwitchMatrix/transitionMatrixRegistry';
import { ALL_PORTFOLIO_COLLECTIONS, getPortfolioProjectsByDomain } from '../data/portfolioProjects/portfolioProjectsRegistry';
import { ALL_DIAGNOSTIC_ASSESSMENTS, getAssessmentBySkillKey } from '../data/skillAssessments/assessmentRegistry';

describe('Enterprise Data Registries Integrity & Lookup Helpers', () => {
  it('loads 15 structured 24-week curriculum tracks and searches topics cleanly', () => {
    expect(ALL_CURRICULUM_TRACKS.length).toBe(15);
    const ids = new Set(ALL_CURRICULUM_TRACKS.map(t => t.trackId));
    expect(ids.size).toBe(15);

    const picked = getCurriculumByTrackId(ALL_CURRICULUM_TRACKS[1].trackId);
    expect(picked.trackId).toBe(ALL_CURRICULUM_TRACKS[1].trackId);
    expect(getCurriculumByTrackId('non-existent').trackId).toBe(ALL_CURRICULUM_TRACKS[0].trackId);

    const pythonMatches = searchCurriculumTopics('SQL');
    expect(pythonMatches.length).toBeGreaterThan(0);
  });

  it('loads question banks, company guides, and salary benchmarks with valid fallbacks', () => {
    expect(ALL_QUESTION_BANKS.length).toBe(8);
    expect(getQuestionBankById('unknown-bank').bankId).toBe(ALL_QUESTION_BANKS[0].bankId);

    expect(ALL_COMPANY_GUIDES.length).toBe(5);
    expect(getCompanyGuidesByCategory('unknown').category).toBe(ALL_COMPANY_GUIDES[0].category);

    expect(ALL_SALARY_BENCHMARKS.length).toBe(4);
    expect(getSalaryBenchmarkByRegion('unknown').region).toBe(ALL_SALARY_BENCHMARKS[0].region);
  });

  it('loads career switch bridges, portfolio specs, and diagnostic assessments cleanly', () => {
    expect(ALL_CAREER_SWITCH_BRIDGES.length).toBe(10);
    expect(ALL_PORTFOLIO_COLLECTIONS.length).toBe(7);
    expect(getPortfolioProjectsByDomain('missing-domain').domain).toBe(ALL_PORTFOLIO_COLLECTIONS[0].domain);

    expect(ALL_DIAGNOSTIC_ASSESSMENTS.length).toBe(8);
    expect(getAssessmentBySkillKey('missing-key').skillKey).toBe(ALL_DIAGNOSTIC_ASSESSMENTS[0].skillKey);
  });
});
