// @vitest-environment jsdom
import React from 'react';
import { describe, it, expect, beforeEach, afterEach } from 'vitest';
import { render, screen, cleanup } from '@testing-library/react';
import { MemoryRouter, Route, Routes } from 'react-router-dom';
import { DashboardPage } from '../pages/DashboardPage';
import { CareerDetailPage } from '../pages/CareerDetailPage';
import { UserProfileProvider } from '../context/UserProfileContext';

describe('DashboardPage and CareerDetailPage Integration Suite', () => {
  beforeEach(() => {
    localStorage.clear();
  });

  afterEach(() => {
    cleanup();
  });

  it('renders DashboardPage welcome KPIs, streak badge, and LearningVelocityWidget', () => {
    render(
      <MemoryRouter initialEntries={['/dashboard']}>
        <UserProfileProvider>
          <Routes>
            <Route path="/dashboard" element={<DashboardPage />} />
          </Routes>
        </UserProfileProvider>
      </MemoryRouter>
    );

    expect(screen.getByText(/Welcome back,/i)).toBeTruthy();
    expect(screen.getByText(/Day Streak/i)).toBeTruthy();
    expect(screen.getByText(/Learning in Telugu/i)).toBeTruthy();
  });

  it('renders CareerDetailPage dynamically for /careers/machine-learning-engineer', () => {
    render(
      <MemoryRouter initialEntries={['/careers/machine-learning-engineer']}>
        <UserProfileProvider>
          <Routes>
            <Route path="/careers/:careerId" element={<CareerDetailPage />} />
          </Routes>
        </UserProfileProvider>
      </MemoryRouter>
    );

    expect(screen.getByRole('heading', { level: 1, name: /Machine Learning Engineer/i })).toBeTruthy();
    expect(screen.getByText(/Market Demand/i)).toBeTruthy();
    expect(screen.getByText(/Why does this career match your profile/i)).toBeTruthy();
  });
});
