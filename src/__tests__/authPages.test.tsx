// @vitest-environment jsdom
import React from 'react';
import { describe, it, expect, beforeEach, afterEach } from 'vitest';
import { render, screen, fireEvent, cleanup } from '@testing-library/react';
import { MemoryRouter, Route, Routes } from 'react-router-dom';
import { AuthProvider } from '../context/AuthContext';
import { AuthLoginPage } from '../pages/AuthLoginPage';
import { AuthForgotPasswordPage } from '../pages/AuthForgotPasswordPage';

describe('AuthLoginPage and AuthForgotPasswordPage', () => {
  beforeEach(() => {
    localStorage.clear();
  });

  afterEach(() => {
    cleanup();
  });

  it('validates login fields, toggles password visibility, and signs in cleanly', () => {
    render(
      <MemoryRouter initialEntries={['/auth/login']}>
        <AuthProvider>
          <Routes>
            <Route path="/auth/login" element={<AuthLoginPage />} />
            <Route path="/dashboard" element={<div>Authenticated Dashboard</div>} />
          </Routes>
        </AuthProvider>
      </MemoryRouter>
    );

    const submitBtn = screen.getByRole('button', { name: /Sign In to Dashboard/i });
    fireEvent.click(submitBtn);
    expect(screen.getByRole('alert').textContent).toContain('registered email and password');

    const emailInput = screen.getByLabelText('Registered Email');
    const passwordInput = screen.getByLabelText('Password') as HTMLInputElement;

    fireEvent.change(emailInput, { target: { value: 'invalid-email' } });
    fireEvent.change(passwordInput, { target: { value: '123456' } });
    fireEvent.click(submitBtn);
    expect(screen.getByRole('alert').textContent).toContain('valid email format');

    expect(passwordInput.type).toBe('password');
    fireEvent.click(screen.getByRole('button', { name: 'Show password' }));
    expect(passwordInput.type).toBe('text');

    fireEvent.change(emailInput, { target: { value: 'learner@skill2career.dev' } });
    fireEvent.click(submitBtn);
    expect(screen.getByText('Authenticated Dashboard')).toBeTruthy();
  });

  it('validates forgot-password email and renders confirmation panel', () => {
    render(
      <MemoryRouter>
        <AuthForgotPasswordPage />
      </MemoryRouter>
    );

    fireEvent.click(screen.getByRole('button', { name: /Send Recovery Link/i }));
    expect(screen.getByRole('alert').textContent).toContain('valid email address');

    fireEvent.change(screen.getByLabelText('Email Address'), { target: { value: 'user@example.com' } });
    fireEvent.click(screen.getByRole('button', { name: /Send Recovery Link/i }));
    expect(screen.getByText('Password Reset Email Sent')).toBeTruthy();
  });
});
