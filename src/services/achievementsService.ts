import { UserProfile } from '../types';

export interface AchievementBadge {
  id: string;
  title: string;
  description: string;
  category: 'Consistency' | 'Skills' | 'Projects' | 'Interviews' | 'Certifications';
  xpReward: number;
  unlocked: boolean;
  progressCurrent: number;
  progressTarget: number;
}

export interface GamificationSummary {
  totalXp: number;
  currentLevel: number;
  rankTitle: string;
  nextLevelXp: number;
  unlockedCount: number;
  totalBadges: number;
  badges: AchievementBadge[];
}

export class AchievementsService {
  /**
   * Evaluates achievement badge progression and XP rank from a UserProfile.
   */
  public evaluateProfile(profile: UserProfile): GamificationSummary {
    const skillsCount = profile.skills?.length || 0;
    const roadmapCount = profile.completedRoadmapTaskIds?.length || 0;
    const projectsCount = profile.completedProjectIds?.length || 0;
    const certsCount = profile.completedCertIds?.length || 0;
    const interviewCount = profile.completedInterviewQuestionIds?.length || 0;
    const savedCount = profile.savedResourceIds?.length || 0;
    const streak = profile.streakDays || 0;

    const badges: AchievementBadge[] = [
      {
        id: 'badge-onboarding',
        title: 'Pathfinder Initiated',
        description: 'Completed career assessment & onboarding profile.',
        category: 'Skills',
        xpReward: 100,
        unlocked: Boolean(profile.onboardingCompleted),
        progressCurrent: profile.onboardingCompleted ? 1 : 0,
        progressTarget: 1,
      },
      {
        id: 'badge-skill-collector',
        title: 'Multi-Skill Foundation',
        description: 'Added 5 or more verified competencies to your profile.',
        category: 'Skills',
        xpReward: 150,
        unlocked: skillsCount >= 5,
        progressCurrent: Math.min(5, skillsCount),
        progressTarget: 5,
      },
      {
        id: 'badge-roadmap-starter',
        title: 'Milestone Momentum',
        description: 'Completed your first 2 personalized roadmap phases.',
        category: 'Consistency',
        xpReward: 200,
        unlocked: roadmapCount >= 2,
        progressCurrent: Math.min(2, roadmapCount),
        progressTarget: 2,
      },
      {
        id: 'badge-roadmap-finisher',
        title: 'Roadmap Navigator',
        description: 'Completed 5 weekly roadmap milestones.',
        category: 'Consistency',
        xpReward: 400,
        unlocked: roadmapCount >= 5,
        progressCurrent: Math.min(5, roadmapCount),
        progressTarget: 5,
      },
      {
        id: 'badge-first-project',
        title: 'Hands-On Builder',
        description: 'Completed 1 portfolio project with verification.',
        category: 'Projects',
        xpReward: 250,
        unlocked: projectsCount >= 1,
        progressCurrent: Math.min(1, projectsCount),
        progressTarget: 1,
      },
      {
        id: 'badge-portfolio-pro',
        title: 'Portfolio Architect',
        description: 'Shipped 2+ portfolio projects demonstrating production skills.',
        category: 'Projects',
        xpReward: 500,
        unlocked: projectsCount >= 2,
        progressCurrent: Math.min(2, projectsCount),
        progressTarget: 2,
      },
      {
        id: 'badge-certified',
        title: 'Industry Credentialed',
        description: 'Achieved 1 industry certification alignment.',
        category: 'Certifications',
        xpReward: 300,
        unlocked: certsCount >= 1,
        progressCurrent: Math.min(1, certsCount),
        progressTarget: 1,
      },
      {
        id: 'badge-interview-ace',
        title: 'Interview Ready',
        description: 'Practiced 5+ role-specific technical and HR interview questions.',
        category: 'Interviews',
        xpReward: 300,
        unlocked: interviewCount >= 5,
        progressCurrent: Math.min(5, interviewCount),
        progressTarget: 5,
      },
      {
        id: 'badge-streak-7',
        title: '7-Day Consistency Streak',
        description: 'Maintained active learning momentum for 7 consecutive days.',
        category: 'Consistency',
        xpReward: 350,
        unlocked: streak >= 7,
        progressCurrent: Math.min(7, streak),
        progressTarget: 7,
      },
      {
        id: 'badge-curator',
        title: 'Resource Curator',
        description: 'Bookmarked 3+ regional or English learning courses in your library.',
        category: 'Skills',
        xpReward: 120,
        unlocked: savedCount >= 3,
        progressCurrent: Math.min(3, savedCount),
        progressTarget: 3,
      },
    ];

    const totalXp = badges.reduce((sum, b) => sum + (b.unlocked ? b.xpReward : 0), 0);
    const currentLevel = Math.floor(totalXp / 300) + 1;
    const nextLevelXp = currentLevel * 300;
    const rankTitle =
      currentLevel >= 8
        ? 'Principal Career Architect'
        : currentLevel >= 5
          ? 'Senior Skill Builder'
          : currentLevel >= 3
            ? 'Focused Specialist'
            : 'Career Explorer';

    return {
      totalXp,
      currentLevel,
      rankTitle,
      nextLevelXp,
      unlockedCount: badges.filter(b => b.unlocked).length,
      totalBadges: badges.length,
      badges,
    };
  }
}

export const achievementsServiceInstance = new AchievementsService();
