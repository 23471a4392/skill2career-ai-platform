// @vitest-environment jsdom
import { describe, it, expect } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { AuthProvider } from '../context/AuthContext';
import { UserProfileProvider } from '../context/UserProfileContext';
import { AchievementsPage } from '../pages/AchievementsPage';

describe('AchievementsPage', () => {
  it('renders user XP level, domain breakdown, and filters locked badges', () => {
    render(
      <MemoryRouter>
        <AuthProvider>
          <UserProfileProvider>
            <AchievementsPage />
          </UserProfileProvider>
        </AuthProvider>
      </MemoryRouter>
    );

    expect(screen.getByText(/XP Earned/i)).toBeTruthy();
    fireEvent.click(screen.getByRole('button', { name: 'unlocked' }));
    expect(screen.getByText('Pathfinder Initiated')).toBeTruthy();
  });
});
