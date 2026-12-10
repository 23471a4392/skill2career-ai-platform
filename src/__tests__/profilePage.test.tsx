// @vitest-environment jsdom
import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { AuthProvider } from '../context/AuthContext';
import { UserProfileProvider } from '../context/UserProfileContext';
import { ProfilePage } from '../pages/ProfilePage';

describe('ProfilePage', () => {
  it('renders profile completeness meter and HTML/JSON export actions', () => {
    render(
      <MemoryRouter>
        <AuthProvider>
          <UserProfileProvider>
            <ProfilePage />
          </UserProfileProvider>
        </AuthProvider>
      </MemoryRouter>
    );

    expect(screen.getByText('Profile Completeness')).toBeTruthy();
    expect(screen.getByRole('button', { name: /Export HTML Report/i })).toBeTruthy();
    expect(screen.getByRole('button', { name: /Export Profile JSON/i })).toBeTruthy();
  });
});
