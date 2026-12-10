// @vitest-environment jsdom
import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { AuthProvider } from '../context/AuthContext';
import { UserProfileProvider } from '../context/UserProfileContext';
import { CareerSwitchPage } from '../pages/CareerSwitchPage';

describe('CareerSwitchPage', () => {
  it('displays non-zero baseline credit and phased transition bridge blueprints', () => {
    render(
      <MemoryRouter>
        <AuthProvider>
          <UserProfileProvider>
            <CareerSwitchPage />
          </UserProfileProvider>
        </AuthProvider>
      </MemoryRouter>
    );

    expect(screen.getByText(/You don't need to start from zero/i)).toBeTruthy();
    expect(screen.getByText(/Estimated Horizon:/i)).toBeTruthy();
  });
});
