import { describe, it, expect } from 'vitest';
import { AchievementsService } from '../services/achievementsService';
import { DEMO_PROFILES } from '../data/demoProfiles';

describe('AchievementsService', () => {
  const service = new AchievementsService();

  it('unlocks badges and calculates XP and rank accurately as profile milestones grow', () => {
    const starter = service.evaluateProfile({
      ...DEMO_PROFILES.student,
      completedProjectIds: [],
      completedRoadmapTaskIds: [],
      completedCertIds: [],
      completedInterviewQuestionIds: [],
      streakDays: 1,
    });

    const achiever = service.evaluateProfile({
      ...DEMO_PROFILES.student,
      completedProjectIds: ['p1', 'p2'],
      completedRoadmapTaskIds: ['r1', 'r2', 'r3', 'r4', 'r5'],
      completedCertIds: ['c1'],
      completedInterviewQuestionIds: ['q1', 'q2', 'q3', 'q4', 'q5'],
      savedResourceIds: ['res1', 'res2', 'res3'],
      streakDays: 10,
    });

    expect(achiever.unlockedCount).toBeGreaterThan(starter.unlockedCount);
    expect(achiever.totalXp).toBeGreaterThan(starter.totalXp + 1000);
    expect(achiever.currentLevel).toBeGreaterThan(starter.currentLevel);
  });
});
