import { UserSkill, SkillProficiency } from '../types';

export interface SkillNode {
  name: string;
  prerequisites: string[];
  estimatedHours: number;
  domain: 'Frontend' | 'Backend' | 'Data' | 'AI/ML' | 'Cloud' | 'Security' | 'Core';
}

export interface LearningPathPlan {
  targetSkill: string;
  orderedSteps: {
    skill: string;
    domain: SkillNode['domain'];
    estimatedHours: number;
    alreadyMastered: boolean;
  }[];
  totalRemainingHours: number;
}

const PROFICIENCY_LEVELS: Record<SkillProficiency, number> = {
  'Never Used': 0,
  'Beginner': 1,
  'Intermediate': 2,
  'Advanced': 3,
  'Expert': 4,
};

const SKILL_DAG: SkillNode[] = [
  { name: 'HTML5', prerequisites: [], estimatedHours: 12, domain: 'Frontend' },
  { name: 'CSS3 / Modern Styling', prerequisites: ['HTML5'], estimatedHours: 18, domain: 'Frontend' },
  { name: 'Tailwind CSS', prerequisites: ['CSS3 / Modern Styling'], estimatedHours: 10, domain: 'Frontend' },
  { name: 'JavaScript', prerequisites: ['HTML5'], estimatedHours: 35, domain: 'Frontend' },
  { name: 'TypeScript', prerequisites: ['JavaScript'], estimatedHours: 20, domain: 'Frontend' },
  { name: 'React', prerequisites: ['JavaScript', 'CSS3 / Modern Styling'], estimatedHours: 40, domain: 'Frontend' },
  { name: 'Next.js', prerequisites: ['React', 'TypeScript'], estimatedHours: 25, domain: 'Frontend' },
  { name: 'Node.js', prerequisites: ['JavaScript'], estimatedHours: 30, domain: 'Backend' },
  { name: 'Express.js', prerequisites: ['Node.js'], estimatedHours: 15, domain: 'Backend' },
  { name: 'SQL', prerequisites: [], estimatedHours: 25, domain: 'Data' },
  { name: 'Python', prerequisites: [], estimatedHours: 35, domain: 'Core' },
  { name: 'Pandas & NumPy', prerequisites: ['Python'], estimatedHours: 20, domain: 'Data' },
  { name: 'Advanced Excel', prerequisites: [], estimatedHours: 16, domain: 'Data' },
  { name: 'Power BI', prerequisites: ['SQL', 'Advanced Excel'], estimatedHours: 24, domain: 'Data' },
  { name: 'Data Analytics', prerequisites: ['SQL', 'Advanced Excel'], estimatedHours: 25, domain: 'Data' },
  { name: 'Probability & Statistics', prerequisites: [], estimatedHours: 30, domain: 'Data' },
  { name: 'Linear Algebra & Calculus', prerequisites: [], estimatedHours: 32, domain: 'AI/ML' },
  { name: 'Machine Learning', prerequisites: ['Python', 'Pandas & NumPy', 'Probability & Statistics'], estimatedHours: 45, domain: 'AI/ML' },
  { name: 'Deep Learning', prerequisites: ['Machine Learning', 'Linear Algebra & Calculus'], estimatedHours: 50, domain: 'AI/ML' },
  { name: 'Artificial Intelligence & Generative AI', prerequisites: ['Deep Learning', 'Python'], estimatedHours: 40, domain: 'AI/ML' },
  { name: 'Linux & Shell Scripting', prerequisites: [], estimatedHours: 20, domain: 'Cloud' },
  { name: 'Git & GitHub', prerequisites: [], estimatedHours: 8, domain: 'Core' },
  { name: 'Docker & Containerization', prerequisites: ['Linux & Shell Scripting'], estimatedHours: 22, domain: 'Cloud' },
  { name: 'Kubernetes (K8s)', prerequisites: ['Docker & Containerization'], estimatedHours: 35, domain: 'Cloud' },
  { name: 'Cloud Computing', prerequisites: ['Linux & Shell Scripting'], estimatedHours: 24, domain: 'Cloud' },
  { name: 'AWS (Amazon Web Services)', prerequisites: ['Cloud Computing'], estimatedHours: 40, domain: 'Cloud' },
  { name: 'DevOps & CI/CD', prerequisites: ['Git & GitHub', 'Docker & Containerization'], estimatedHours: 28, domain: 'Cloud' },
  { name: 'Terraform (IaC)', prerequisites: ['AWS (Amazon Web Services)', 'DevOps & CI/CD'], estimatedHours: 22, domain: 'Cloud' },
  { name: 'Data Structures & Algorithms', prerequisites: ['Python'], estimatedHours: 60, domain: 'Core' },
];

export class SkillGraphEngine {
  private readonly nodes: Map<string, SkillNode>;

  constructor(customNodes: SkillNode[] = SKILL_DAG) {
    this.nodes = new Map(customNodes.map(n => [n.name.toLowerCase(), n]));
  }

  public getNode(skillName: string): SkillNode | undefined {
    return this.nodes.get(skillName.toLowerCase().trim());
  }

  public getAllNodes(): SkillNode[] {
    return Array.from(this.nodes.values());
  }

  /**
   * Verifies the prerequisite graph contains no cyclic dependencies using DFS 3-color marking.
   */
  public hasCycle(): boolean {
    const state = new Map<string, 0 | 1 | 2>(); // 0=unvisited, 1=visiting, 2=visited

    const dfs = (key: string): boolean => {
      const currentState = state.get(key) ?? 0;
      if (currentState === 1) return true;
      if (currentState === 2) return false;

      state.set(key, 1);
      const node = this.nodes.get(key);
      if (node) {
        for (const prereq of node.prerequisites) {
          const pKey = prereq.toLowerCase();
          if (this.nodes.has(pKey) && dfs(pKey)) {
            return true;
          }
        }
      }
      state.set(key, 2);
      return false;
    };

    for (const key of this.nodes.keys()) {
      if (dfs(key)) return true;
    }
    return false;
  }

  /**
   * Computes a topological ordering of all skills so every prerequisite appears before its dependents.
   */
  public getTopologicalOrder(): string[] {
    const visited = new Set<string>();
    const order: string[] = [];

    const visit = (key: string) => {
      if (visited.has(key)) return;
      visited.add(key);
      const node = this.nodes.get(key);
      if (!node) return;

      for (const prereq of node.prerequisites) {
        const pKey = prereq.toLowerCase();
        if (this.nodes.has(pKey)) {
          visit(pKey);
        }
      }
      order.push(node.name);
    };

    for (const key of this.nodes.keys()) {
      visit(key);
    }

    return order;
  }

  /**
   * Builds the minimal prerequisite chain needed to learn a target skill given current user skills.
   */
  public getLearningPathForSkill(targetSkill: string, userSkills: UserSkill[] = []): LearningPathPlan {
    const masteredSet = new Set(
      userSkills
        .filter(s => PROFICIENCY_LEVELS[s.proficiency] >= 2)
        .map(s => s.name.toLowerCase().trim())
    );

    const visited = new Set<string>();
    const orderedSteps: LearningPathPlan['orderedSteps'] = [];

    const collectDeps = (skillKey: string) => {
      if (visited.has(skillKey)) return;
      visited.add(skillKey);

      const node = this.nodes.get(skillKey);
      if (!node) return;

      for (const prereq of node.prerequisites) {
        collectDeps(prereq.toLowerCase());
      }

      orderedSteps.push({
        skill: node.name,
        domain: node.domain,
        estimatedHours: node.estimatedHours,
        alreadyMastered: masteredSet.has(skillKey),
      });
    };

    const targetNode = this.getNode(targetSkill);
    if (targetNode) {
      collectDeps(targetNode.name.toLowerCase());
    } else {
      orderedSteps.push({
        skill: targetSkill,
        domain: 'Core',
        estimatedHours: 20,
        alreadyMastered: masteredSet.has(targetSkill.toLowerCase().trim()),
      });
    }

    const totalRemainingHours = orderedSteps
      .filter(step => !step.alreadyMastered)
      .reduce((sum, step) => sum + step.estimatedHours, 0);

    return {
      targetSkill: targetNode?.name ?? targetSkill,
      orderedSteps,
      totalRemainingHours,
    };
  }

  /**
   * Returns skills whose prerequisites are all satisfied by the user's current Intermediate+ skills.
   */
  public getUnlockedNextSkills(userSkills: UserSkill[]): SkillNode[] {
    const masteredSet = new Set(
      userSkills
        .filter(s => PROFICIENCY_LEVELS[s.proficiency] >= 2)
        .map(s => s.name.toLowerCase().trim())
    );

    return Array.from(this.nodes.values()).filter(node => {
      const key = node.name.toLowerCase();
      if (masteredSet.has(key)) return false;
      return node.prerequisites.every(p => masteredSet.has(p.toLowerCase()));
    });
  }
}

export const skillGraphEngineInstance = new SkillGraphEngine();
