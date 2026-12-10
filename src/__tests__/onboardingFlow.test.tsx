// @vitest-environment jsdom
import React from 'react';
import { describe, it, expect, beforeEach, afterEach } from 'vitest';
import { render, screen, fireEvent, cleanup } from '@testing-library/react';
import { MemoryRouter, Route, Routes } from 'react-router-dom';
import { OnboardingPage } from '../pages/OnboardingPage';
import { UserProfileProvider } from '../context/UserProfileContext';

describe('OnboardingPage draft persistence & preview', () => {
  beforeEach(() => {
    localStorage.clear();
    window.scrollTo = () => {};
  });

  afterEach(() => {
    cleanup();
  });

  it('auto-saves onboarding progress across steps and restores draft', () => {
    const { unmount } = render(
      <MemoryRouter initialEntries={['/onboarding']}>
        <UserProfileProvider>
          <Routes>
            <Route path="/onboarding" element={<OnboardingPage />} />
            <Route path="/dashboard" element={<div>Dashboard Reached</div>} />
          </Routes>
        </UserProfileProvider>
      </MemoryRouter>
    );

    fireEvent.click(screen.getByText('Continue'));
    const rawDraft = localStorage.getItem('s2c_onboarding_draft');
    expect(rawDraft).toBeTruthy();
    expect(JSON.parse(rawDraft as string).step).toBe(2);

    unmount();

    render(
      <MemoryRouter initialEntries={['/onboarding']}>
        <UserProfileProvider>
          <Routes>
            <Route path="/onboarding" element={<OnboardingPage />} />
          </Routes>
        </UserProfileProvider>
      </MemoryRouter>
    );

    expect(JSON.parse(localStorage.getItem('s2c_onboarding_draft') as string).step).toBe(2);
  });

  it('shows live Top 3 career match preview on step 9 and clears draft upon submit', () => {
    localStorage.setItem(
      's2c_onboarding_draft',
      JSON.stringify({ step: 9, formData: { careerGoal: 'Get a job' } })
    );

    render(
      <MemoryRouter initialEntries={['/onboarding']}>
        <UserProfileProvider>
          <Routes>
            <Route path="/onboarding" element={<OnboardingPage />} />
            <Route path="/dashboard" element={<div>Dashboard Reached</div>} />
          </Routes>
        </UserProfileProvider>
      </MemoryRouter>
    );

    expect(screen.getByLabelText('Top career match preview')).toBeTruthy();
    expect(screen.getByText('#1 Fit')).toBeTruthy();

    fireEvent.click(screen.getByText('Generate My Career Path'));
    expect(screen.getByText('Dashboard Reached')).toBeTruthy();
    expect(localStorage.getItem('s2c_onboarding_draft')).toBeNull();
  });
});
