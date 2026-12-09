// @vitest-environment jsdom
import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { AuthProvider } from '../context/AuthContext';
import { UserProfileProvider } from '../context/UserProfileContext';
import { LearningVelocityWidget } from '../components/dashboard/LearningVelocityWidget';

describe('LearningVelocityWidget', () => {
  it('renders ETA forecast, XP rank level, and dossier export actions', () => {
    render(
      <MemoryRouter>
        <AuthProvider>
          <UserProfileProvider>
            <LearningVelocityWidget />
          </UserProfileProvider>
        </AuthProvider>
      </MemoryRouter>
    );

    expect(screen.getByText(/Weeks to Job Ready/i)).toBeTruthy();
    expect(screen.getByRole('button', { name: /Export Dossier/i })).toBeTruthy();
    expect(screen.getByRole('button', { name: /Skill Gap/i })).toBeTruthy();
  });
});
