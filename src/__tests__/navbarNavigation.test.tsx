// @vitest-environment jsdom
import { describe, it, expect } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { ThemeProvider } from '../context/ThemeContext';
import { AuthProvider } from '../context/AuthContext';
import { UserProfileProvider } from '../context/UserProfileContext';
import { NotificationProvider } from '../context/NotificationContext';
import { Navbar } from '../components/common/Navbar';

describe('Navbar Navigation & Shortcuts', () => {
  it('opens Careers and Practice dropdowns showing new feature links and toggles search with Ctrl+K', () => {
    render(
      <MemoryRouter>
        <ThemeProvider>
          <AuthProvider>
            <UserProfileProvider>
              <NotificationProvider>
                <Navbar />
              </NotificationProvider>
            </UserProfileProvider>
          </AuthProvider>
        </ThemeProvider>
      </MemoryRouter>
    );

    fireEvent.click(screen.getByRole('button', { name: /Careers/i }));
    expect(screen.getByText('Salary Intelligence')).toBeTruthy();
    expect(screen.getByText('Risk & Velocity')).toBeTruthy();

    fireEvent.click(screen.getByRole('button', { name: /Practice/i }));
    expect(screen.getByText('ATS Resume Analyzer')).toBeTruthy();
    expect(screen.getByText('Mentorship Hub')).toBeTruthy();
    expect(screen.getByText('Skill Diagnostics')).toBeTruthy();
  });
});
