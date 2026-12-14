// @vitest-environment jsdom
import React from 'react';
import { describe, it, expect, beforeEach, afterEach } from 'vitest';
import { render, screen, fireEvent, cleanup } from '@testing-library/react';
import { ThemeProvider, useTheme } from '../context/ThemeContext';
import { AuthProvider, useAuth } from '../context/AuthContext';

const ThemeHarness: React.FC = () => {
  const { theme, toggleTheme, setTheme } = useTheme();
  return (
    <div>
      <span data-testid="theme-val">{theme}</span>
      <button type="button" onClick={toggleTheme}>Toggle Theme</button>
      <button type="button" onClick={() => setTheme('light')}>Force Light</button>
    </div>
  );
};

const AuthHarness: React.FC = () => {
  const { isAuthenticated, userEmail, userRole, login, logout, switchDemoUser } = useAuth();
  return (
    <div>
      <span data-testid="auth-state">{isAuthenticated ? 'in' : 'out'}</span>
      <span data-testid="auth-email">{userEmail}</span>
      <span data-testid="auth-role">{userRole}</span>
      <button type="button" onClick={() => login('pro@s2c.dev', 'professional')}>Login Pro</button>
      <button type="button" onClick={() => switchDemoUser('admin')}>Demo Admin</button>
      <button type="button" onClick={logout}>Logout</button>
    </div>
  );
};

describe('ThemeContext and AuthContext', () => {
  beforeEach(() => {
    localStorage.clear();
    document.documentElement.className = '';
  });

  afterEach(() => {
    cleanup();
  });

  it('toggles dark/light classes and persists theme preference', () => {
    render(
      <ThemeProvider>
        <ThemeHarness />
      </ThemeProvider>
    );

    expect(screen.getByTestId('theme-val').textContent).toBe('dark');
    expect(document.documentElement.classList.contains('dark')).toBe(true);

    fireEvent.click(screen.getByText('Toggle Theme'));
    expect(screen.getByTestId('theme-val').textContent).toBe('light');
    expect(document.documentElement.classList.contains('light')).toBe(true);
    expect(document.documentElement.classList.contains('dark')).toBe(false);
    expect(localStorage.getItem('skill2career_theme')).toBe('light');

    fireEvent.click(screen.getByText('Toggle Theme'));
    expect(screen.getByTestId('theme-val').textContent).toBe('dark');

    fireEvent.click(screen.getByText('Force Light'));
    expect(document.documentElement.getAttribute('data-theme')).toBe('light');
  });

  it('handles login, logout, and admin demo switch in AuthContext', () => {
    render(
      <AuthProvider>
        <AuthHarness />
      </AuthProvider>
    );

    expect(screen.getByTestId('auth-state').textContent).toBe('in');

    fireEvent.click(screen.getByText('Login Pro'));
    expect(screen.getByTestId('auth-email').textContent).toBe('pro@s2c.dev');
    expect(screen.getByTestId('auth-role').textContent).toBe('professional');

    fireEvent.click(screen.getByText('Demo Admin'));
    expect(screen.getByTestId('auth-email').textContent).toBe('admin@skill2career.com');
    expect(screen.getByTestId('auth-role').textContent).toBe('admin');

    fireEvent.click(screen.getByText('Logout'));
    expect(screen.getByTestId('auth-state').textContent).toBe('out');
    expect(screen.getByTestId('auth-role').textContent).toBe('guest');
  });
});
