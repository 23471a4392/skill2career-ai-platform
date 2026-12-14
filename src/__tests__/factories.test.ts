import { describe, it, expect } from 'vitest';
import { buildTestProfile, buildTestSkill } from './factories';

describe('Test Factories', () => {
  it('builds isolated UserProfile copies with overridden skills and clean progress arrays', () => {
    const p1 = buildTestProfile({
      fullName: 'Ananya Rao',
      skills: [buildTestSkill('React', 'Advanced', 'Frameworks & Tools')],
    });
    const p2 = buildTestProfile({ fullName: 'Vikram Nair' });

    expect(p1.fullName).toBe('Ananya Rao');
    expect(p1.skills).toHaveLength(1);
    expect(p2.skills.length).toBeGreaterThan(1);
    expect(p1.completedProjectIds).toEqual([]);
  });
});
