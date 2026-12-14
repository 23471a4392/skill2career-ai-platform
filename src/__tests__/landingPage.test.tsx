// @vitest-environment jsdom
import React from 'react';
import { describe, it, expect, beforeEach, afterEach } from 'vitest';
import { render, screen, fireEvent, cleanup } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { LandingPage } from '../pages/LandingPage';
import { AuthProvider } from '../context/AuthContext';

describe('LandingPage & Live Sandbox Simulator', () => {
  beforeEach(() => {
    localStorage.clear();
  });

  afterEach(() => {
    cleanup();
  });

  it('renders dual Sign Up and Sign In hero CTAs with proper route targets', () => {
    render(
      <MemoryRouter>
        <AuthProvider>
          <LandingPage />
        </AuthProvider>
      </MemoryRouter>
    );

    expect(screen.getByText(/Tell us what you know\./i)).toBeTruthy();

    const signupLink = screen.getByRole('link', { name: /Start Free 9-Step Assessment/i });
    const loginLink = screen.getByRole('link', { name: /Sign In to Existing Account/i });
    expect(signupLink.getAttribute('href')).toBe('/auth/signup');
    expect(loginLink.getAttribute('href')).toBe('/auth/login');
  });

  it('updates live interactive skill chips and renders 3 match preview cards', () => {
    render(
      <MemoryRouter>
        <AuthProvider>
          <LandingPage />
        </AuthProvider>
      </MemoryRouter>
    );

    const reactChip = screen.getByRole('button', { name: /\+ React/i });
    fireEvent.click(reactChip);
    expect(screen.getByRole('button', { name: /✓ React/i })).toBeTruthy();
    expect(screen.getAllByText(/%/).length).toBeGreaterThanOrEqual(3);
  });
});
