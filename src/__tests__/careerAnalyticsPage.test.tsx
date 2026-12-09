// @vitest-environment jsdom
import { describe, it, expect } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { AuthProvider } from '../context/AuthContext';
import { UserProfileProvider } from '../context/UserProfileContext';
import { CareerAnalyticsPage } from '../pages/CareerAnalyticsPage';

describe('CareerAnalyticsPage', () => {
  it('renders resilience scores, optimized career hops, and updates velocity ETA', () => {
    render(
      <MemoryRouter>
        <AuthProvider>
          <UserProfileProvider>
            <CareerAnalyticsPage />
          </UserProfileProvider>
        </AuthProvider>
      </MemoryRouter>
    );

    expect(screen.getByText(/Automation Resilience, Trajectory & Readiness ETA/i)).toBeTruthy();
    const slider = screen.getByLabelText(/Study Hours \/ Week/i);
    fireEvent.change(slider, { target: { value: '40' } });
    expect(screen.getByText(/High Fatigue Risk/i)).toBeTruthy();
  });
});
