import { describe, it, expect } from 'vitest';
import { CareerEngineService } from '../services/careerEngine';
import { SkillGapEngineService } from '../services/skillGapEngine';
import { RoadmapEngineService } from '../services/roadmapEngine';
import { ReadinessEngineService } from '../services/readinessEngine';
import { ResourceService } from '../services/resourceService';
import { LEARNING_RESOURCES } from '../data/resources';
import { buildTestProfile, buildTestSkill } from './factories';

describe('End-to-End User Capability -> Job Readiness Pipeline', () => {
  it('progresses a B.Com switcher from foundational readiness to higher score through learning milestones', () => {
    const switcher = buildTestProfile({
      highestQualification: 'B.Com',
      degreeName: 'Bachelor of Commerce',
      preferredLanguage: 'Hindi',
      careerGoal: 'Career switch',
      experienceLevel: 'Fresher',
      targetCareerId: 'data-analyst',
      skills: [
        buildTestSkill('Advanced Excel', 'Intermediate', 'Data & AI'),
        buildTestSkill('SQL', 'Beginner', 'Programming'),
      ],
      completedRoadmapTaskIds: [],
      completedProjectIds: [],
      completedCertIds: [],
      completedInterviewQuestionIds: [],
    });

    // 1. Career Matching
    const matches = CareerEngineService.calculateAllMatches(switcher);
    expect(matches.length).toBeGreaterThanOrEqual(12);
    const dataAnalystMatch = matches.find(m => m.careerId === 'data-analyst');
    expect(dataAnalystMatch).toBeTruthy();

    // 2. Skill Gap Analysis
    const initialGap = SkillGapEngineService.analyzeSkillGap(switcher, 'data-analyst');
    expect(initialGap.missingSkills.length + initialGap.developingSkills.length).toBeGreaterThan(0);

    // 3. Language-aware Resource Discovery
    const hindiResources = ResourceService.filterResources(LEARNING_RESOURCES, { language: 'Hindi' });
    expect(hindiResources.length).toBeGreaterThan(0);
    expect(hindiResources.every(r => r.language === 'Hindi')).toBe(true);

    // 4. Personalized Roadmap Generation
    const roadmap = RoadmapEngineService.generatePersonalizedRoadmap(switcher, 'data-analyst');
    expect(roadmap.items.length).toBeGreaterThan(0);

    // 5. Initial Readiness Baseline
    const beforeReadiness = ReadinessEngineService.calculateJobReadiness(switcher, 'data-analyst');

    // 6. Simulate completing roadmap tasks, 2 projects, 1 cert, 5 interview questions & upskilling
    const progressedProfile = buildTestProfile({
      ...switcher,
      skills: [
        buildTestSkill('Python', 'Advanced', 'Programming'),
        buildTestSkill('SQL', 'Advanced', 'Programming'),
        buildTestSkill('Power BI', 'Intermediate', 'Data & AI'),
        buildTestSkill('Advanced Excel', 'Advanced', 'Data & AI'),
        buildTestSkill('Statistics & Probability', 'Intermediate', 'Data & AI'),
      ],
      completedRoadmapTaskIds: roadmap.items.slice(0, 6).map(i => i.id),
      completedProjectIds: ['sales-dashboard', 'customer-churn-analysis'],
      completedCertIds: ['google-data-analytics'],
      completedInterviewQuestionIds: ['q1', 'q2', 'q3', 'q4', 'q5'],
    });

    const afterReadiness = ReadinessEngineService.calculateJobReadiness(progressedProfile, 'data-analyst');
    expect(afterReadiness.overallPercentage).toBeGreaterThan(beforeReadiness.overallPercentage);
    expect(afterReadiness.skillsScore).toBeGreaterThan(beforeReadiness.skillsScore);
    expect(afterReadiness.projectsScore).toBe(100);
    expect(afterReadiness.interviewScore).toBe(100);
    expect(['Near Ready', 'Job Ready']).toContain(afterReadiness.readinessTier);
  });
});
