// @vitest-environment jsdom
import { describe, it, expect } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { SkillDependencyGraph } from '../components/career/SkillDependencyGraph';
import { CAREERS } from '../data/careers';

describe('SkillDependencyGraph', () => {
  it('displays ordered prerequisite chain and switches target skill cleanly', () => {
    const mlCareer = CAREERS.find(c => c.id === 'machine-learning-engineer') || CAREERS[0];
    render(
      <SkillDependencyGraph
        requiredSkills={mlCareer.primarySkills}
        userSkills={[{ name: 'Python', category: 'Programming', proficiency: 'Intermediate' }]}
      />
    );

    expect(screen.getByText('Recommended Skill Acquisition Chain')).toBeTruthy();
    const mlBtn = screen.getByRole('button', { name: 'Machine Learning' });
    fireEvent.click(mlBtn);
    expect(screen.getAllByText('Pandas & NumPy').length).toBeGreaterThanOrEqual(1);
    expect(screen.getByText('Core • Mastered')).toBeTruthy();
  });
});
