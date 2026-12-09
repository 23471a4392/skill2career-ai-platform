// @vitest-environment jsdom
import { describe, it, expect } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { SkillAssessmentPage } from '../pages/SkillAssessmentPage';

describe('SkillAssessmentPage', () => {
  it('switches assessment tracks and evaluates submitted diagnostic quiz', () => {
    render(
      <MemoryRouter>
        <SkillAssessmentPage />
      </MemoryRouter>
    );

    expect(screen.getByText('Skill Diagnostic Assessments')).toBeTruthy();
    fireEvent.click(screen.getByRole('button', { name: 'REACT' }));
    expect(screen.getByRole('heading', { name: /React & Frontend Architecture Assessment/i })).toBeTruthy();

    fireEvent.click(screen.getByRole('button', { name: /Submit Assessment/i }));
    expect(screen.getByRole('region', { name: 'Assessment Result' })).toBeTruthy();
  });
});
