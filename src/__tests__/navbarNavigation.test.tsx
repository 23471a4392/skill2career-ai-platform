// @vitest-environment jsdom
import { describe, it, expect, afterEach } from 'vitest';
import { render, screen, fireEvent, cleanup } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { ThemeProvider } from '../context/ThemeContext';
import { AuthProvider } from '../context/AuthContext';
import { UserProfileProvider } from '../context/UserProfileContext';
import { NotificationProvider } from '../context/NotificationContext';
import { Navbar } from '../components/common/Navbar';

describe('Navbar Navigation & Shortcuts', () => {
  afterEach(() => {
    cleanup();
  });

  it('opens Careers and Practice dropdowns showing new feature links', () => {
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

  it('opens KeyboardShortcutsModal from navbar trigger and ? hotkey', () => {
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

    fireEvent.click(screen.getByRole('button', { name: 'Keyboard Shortcuts' }));
    expect(screen.getByText('Keyboard Shortcuts & Navigation')).toBeTruthy();

    fireEvent.keyDown(window, { key: 'Escape' });
    expect(screen.queryByText('Keyboard Shortcuts & Navigation')).toBeNull();

    fireEvent.keyDown(window, { key: '?' });
    expect(screen.getByText('Keyboard Shortcuts & Navigation')).toBeTruthy();
  });
});
