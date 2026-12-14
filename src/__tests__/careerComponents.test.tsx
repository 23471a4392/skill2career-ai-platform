// @vitest-environment jsdom
import React from 'react';
import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import { render, screen, fireEvent, cleanup } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { CAREERS } from '../data/careers';
import { CareerEngineService } from '../services/careerEngine';
import { SkillGapEngineService } from '../services/skillGapEngine';
import { UserProfileProvider } from '../context/UserProfileContext';
import { CareerCard } from '../components/career/CareerCard';
import { WhyThisCareer } from '../components/career/WhyThisCareer';
import { SkillGapVisualizer } from '../components/career/SkillGapVisualizer';
import { CareerProgressionTree } from '../components/career/CareerProgressionTree';
import { buildTestProfile } from './factories';

describe('Career Domain Components Suite', () => {
  beforeEach(() => {
    localStorage.clear();
  });

  afterEach(() => {
    cleanup();
  });

  it('renders CareerCard match metrics, toggles bookmark, and invokes Set Target', () => {
    const career = CAREERS[0];
    const profile = buildTestProfile();
    const match = CareerEngineService.evaluateCareerMatch(profile, career);
    const onSetTarget = vi.fn();

    render(
      <MemoryRouter>
        <UserProfileProvider>
          <CareerCard career={career} matchScore={match} onSetTarget={onSetTarget} />
        </UserProfileProvider>
      </MemoryRouter>
    );

    expect(screen.getByText(career.title)).toBeTruthy();
    expect(screen.getByText(`${match.matchPercentage}%`)).toBeTruthy();

    fireEvent.click(screen.getByRole('button', { name: 'Set Target' }));
    expect(onSetTarget).toHaveBeenCalledWith(career.id);

    fireEvent.click(screen.getByRole('button', { name: 'Bookmark Career' }));
  });

  it('renders WhyThisCareer explanation and SkillGapVisualizer + CareerProgressionTree stages', () => {
    const career = CAREERS[0];
    const profile = buildTestProfile();
    const match = CareerEngineService.evaluateCareerMatch(profile, career);
    const gap = SkillGapEngineService.analyzeSkillGap(profile, career.id);

    render(
      <MemoryRouter>
        <UserProfileProvider>
          <WhyThisCareer career={career} matchScore={match} />
          <SkillGapVisualizer analysis={gap} targetCareerTitle={career.title} />
          <CareerProgressionTree progression={career.careerProgression} />
        </UserProfileProvider>
      </MemoryRouter>
    );

    expect(screen.getByText('Why does this career match your profile?')).toBeTruthy();
    expect(screen.getByText(match.explanation.primaryReason)).toBeTruthy();
    expect(screen.getByText(`Capability Matrix for ${career.title}`)).toBeTruthy();
    expect(screen.getByText('Career Hierarchy & Salary Trajectory')).toBeTruthy();
    expect(screen.getByText(`${gap.overallReadiness}%`)).toBeTruthy();
  });
});
