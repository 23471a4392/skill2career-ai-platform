import { describe, it, expect } from 'vitest';
import { SkillGraphEngine } from '../engines/skillGraphEngine';
import { UserSkill } from '../types';

describe('SkillGraphEngine', () => {
  const engine = new SkillGraphEngine();

  it('guarantees the default skill prerequisite graph is acyclic', () => {
    expect(engine.hasCycle()).toBe(false);
    const topo = engine.getTopologicalOrder();
    expect(topo.length).toBeGreaterThan(20);
    expect(topo.indexOf('JavaScript')).toBeLessThan(topo.indexOf('React'));
    expect(topo.indexOf('React')).toBeLessThan(topo.indexOf('Next.js'));
  });

  it('computes ordered learning path and excludes mastered prerequisites from remaining hours', () => {
    const beginnerPlan = engine.getLearningPathForSkill('React', []);
    const skillsInOrder = beginnerPlan.orderedSteps.map(s => s.skill);
    expect(skillsInOrder).toEqual(['HTML5', 'JavaScript', 'CSS3 / Modern Styling', 'React']);
    expect(beginnerPlan.totalRemainingHours).toBe(105);

    const partialSkills: UserSkill[] = [
      { name: 'HTML5', category: 'Frameworks & Tools', proficiency: 'Intermediate' },
      { name: 'CSS3 / Modern Styling', category: 'Frameworks & Tools', proficiency: 'Advanced' },
    ];
    const partialPlan = engine.getLearningPathForSkill('React', partialSkills);
    expect(partialPlan.totalRemainingHours).toBe(75);
  });

  it('detects newly unlocked skills based on satisfied prerequisites', () => {
    const userSkills: UserSkill[] = [
      { name: 'Python', category: 'Programming', proficiency: 'Intermediate' },
      { name: 'SQL', category: 'Programming', proficiency: 'Intermediate' },
    ];
    const unlocked = engine.getUnlockedNextSkills(userSkills).map(n => n.name);
    expect(unlocked).toContain('Pandas & NumPy');
    expect(unlocked).toContain('Data Structures & Algorithms');
    expect(unlocked).not.toContain('Machine Learning'); // Still missing Pandas & Statistics
  });
});
