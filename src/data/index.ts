// Clean barrel exports for core domain datasets and enterprise registries

export { CAREERS, CAREER_CATEGORIES } from './careers';
export { SKILL_DEFINITIONS } from './skills';
export { DEGREE_OPTIONS } from './degrees';
export { LEARNING_RESOURCES, LANGUAGE_OPTIONS, RESOURCE_TYPE_OPTIONS } from './resources';
export { RECOMMENDED_PROJECTS } from './projects';
export { CERTIFICATIONS } from './certifications';
export { INTERVIEW_QUESTIONS } from './interviewQuestions';
export { DEMO_PROFILES } from './demoProfiles';
export { STUDENT_SUCCESS_STORIES, HIRING_PARTNER_LOGOS } from './humanStories';
export type { StudentSuccessStory } from './humanStories';
export type { AdminUserRecord } from './mockAdminData';

export {
  ALL_CURRICULUM_TRACKS,
  getCurriculumByTrackId,
  searchCurriculumTopics,
} from './curriculum/curriculumRegistry';
export {
  ALL_QUESTION_BANKS,
  getQuestionBankById,
} from './questionBank/questionBankRegistry';
export {
  ALL_COMPANY_GUIDES,
  getCompanyGuidesByCategory,
} from './companyGuides/companyGuidesRegistry';
export {
  ALL_SALARY_BENCHMARKS,
  getSalaryBenchmarkByRegion,
} from './salaryBenchmarks/salaryBenchmarkRegistry';
export { ALL_CAREER_SWITCH_BRIDGES } from './careerSwitchMatrix/transitionMatrixRegistry';
export {
  ALL_PORTFOLIO_COLLECTIONS,
  getPortfolioProjectsByDomain,
} from './portfolioProjects/portfolioProjectsRegistry';
export {
  ALL_DIAGNOSTIC_ASSESSMENTS,
  getAssessmentBySkillKey,
} from './skillAssessments/assessmentRegistry';
