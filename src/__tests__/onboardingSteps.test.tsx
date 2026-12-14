// @vitest-environment jsdom
import React from 'react';
import { describe, it, expect, vi, afterEach } from 'vitest';
import { render, screen, fireEvent, cleanup } from '@testing-library/react';
import { StepEducation } from '../components/onboarding/StepEducation';
import { StepSkills } from '../components/onboarding/StepSkills';
import { StepLanguage } from '../components/onboarding/StepLanguage';
import { StepCareerGoal } from '../components/onboarding/StepCareerGoal';
import { UserProfile } from '../types';

describe('Onboarding Step Components Suite', () => {
  afterEach(() => {
    cleanup();
  });

  it('triggers onChange in StepEducation when choosing a non-technical degree', () => {
    const onChange = vi.fn();
    render(<StepEducation formData={{ highestQualification: 'B.Tech' }} onChange={onChange} />);

    fireEvent.click(screen.getByText('B.Com'));
    expect(onChange).toHaveBeenCalledWith({ highestQualification: 'B.Com' });
  });

  it('filters and toggles skills in StepSkills', () => {
    const onChange = vi.fn();
    render(<StepSkills formData={{ skills: [] }} onChange={onChange} />);

    const searchInput = screen.getByPlaceholderText(/Search/i);
    fireEvent.change(searchInput, { target: { value: 'Python' } });
    fireEvent.click(screen.getByText('Python'));

    expect(onChange).toHaveBeenCalledWith({
      skills: [{ name: 'Python', category: 'Programming', proficiency: 'Beginner' }],
    });
  });

  it('allows selecting Telugu or Hindi learning language in StepLanguage', () => {
    const onChange = vi.fn();
    render(<StepLanguage formData={{ preferredLanguage: 'English' }} onChange={onChange} />);

    fireEvent.click(screen.getByText(/Telugu/i));
    expect(onChange).toHaveBeenCalledWith({ preferredLanguage: 'Telugu' });
  });

  it('updates primary goal in StepCareerGoal', () => {
    const onChange = vi.fn();
    const formData: Partial<UserProfile> = { careerGoal: 'Get a job' };
    render(<StepCareerGoal formData={formData} onChange={onChange} />);

    fireEvent.click(screen.getByText('Career Switch / Pivot'));
    expect(onChange).toHaveBeenCalledWith({ careerGoal: 'Career switch' });
  });
});
