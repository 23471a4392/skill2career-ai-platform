import { describe, it, expect } from 'vitest';
import { CAREERS } from '../data/careers';
import { SKILL_DEFINITIONS } from '../data/skills';
import { LEARNING_RESOURCES } from '../data/resources';
import { RECOMMENDED_PROJECTS } from '../data/projects';
import { CERTIFICATIONS } from '../data/certifications';
import { INTERVIEW_QUESTIONS } from '../data/interviewQuestions';

function assertUniqueIds(items: Array<{ id: string }>, label: string): void {
  const seen = new Set<string>();
  const duplicates: string[] = [];
  for (const item of items) {
    if (seen.has(item.id)) {
      duplicates.push(item.id);
    }
    seen.add(item.id);
  }
  expect(duplicates, `Duplicate IDs in ${label}`).toEqual([]);
}

describe('Core Catalog Data Integrity', () => {
  it('enforces globally unique IDs across all primary catalogs', () => {
    assertUniqueIds(CAREERS, 'CAREERS');
    assertUniqueIds(SKILL_DEFINITIONS, 'SKILL_DEFINITIONS');
    assertUniqueIds(LEARNING_RESOURCES, 'LEARNING_RESOURCES');
    assertUniqueIds(RECOMMENDED_PROJECTS, 'RECOMMENDED_PROJECTS');
    assertUniqueIds(CERTIFICATIONS, 'CERTIFICATIONS');
    assertUniqueIds(INTERVIEW_QUESTIONS, 'INTERVIEW_QUESTIONS');
  });

  it('validates external HTTPS URLs for all learning resources and certifications', () => {
    for (const resource of LEARNING_RESOURCES) {
      expect(resource.url.startsWith('https://')).toBe(true);
      expect(resource.title.trim().length).toBeGreaterThan(2);
    }

    for (const cert of CERTIFICATIONS) {
      expect(cert.officialUrl.startsWith('https://')).toBe(true);
      expect(cert.provider.trim().length).toBeGreaterThan(1);
    }
  });

  it('maintains valid career cross-references and multi-language resource coverage', () => {
    const careerIds = new Set(CAREERS.map(c => c.id));
    expect(CAREERS.length).toBeGreaterThanOrEqual(12);

    for (const career of CAREERS) {
      expect(career.primarySkills.length).toBeGreaterThan(0);
      expect(career.careerProgression.length).toBe(3);
    }

    for (const project of RECOMMENDED_PROJECTS) {
      expect(careerIds.has(project.careerId), `Invalid careerId on project ${project.id}`).toBe(true);
    }

    for (const cert of CERTIFICATIONS) {
      for (const cid of cert.careerIds) {
        expect(careerIds.has(cid), `Invalid careerId "${cid}" on cert ${cert.id}`).toBe(true);
      }
    }

    const languagesPresent = new Set(LEARNING_RESOURCES.map(r => r.language));
    expect(languagesPresent.has('English')).toBe(true);
    expect(languagesPresent.has('Telugu')).toBe(true);
    expect(languagesPresent.has('Hindi')).toBe(true);
    expect(languagesPresent.has('Tamil')).toBe(true);
    expect(languagesPresent.has('Kannada')).toBe(true);
  });
});
