// @vitest-environment jsdom
import { describe, it, expect } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { AuthProvider } from '../context/AuthContext';
import { UserProfileProvider } from '../context/UserProfileContext';
import { ProjectsPage } from '../pages/ProjectsPage';

describe('ProjectsPage', () => {
  it('switches between Career Capstones and Enterprise Architecture Specs tabs', () => {
    render(
      <MemoryRouter>
        <AuthProvider>
          <UserProfileProvider>
            <ProjectsPage />
          </UserProfileProvider>
        </AuthProvider>
      </MemoryRouter>
    );

    expect(screen.getByText('Portfolio Project Engine')).toBeTruthy();
    fireEvent.click(screen.getByRole('tab', { name: /Enterprise Architecture Specs/i }));
    expect(screen.getByText(/Production-Grade Frontend & Web Applications/i)).toBeTruthy();
  });
});
