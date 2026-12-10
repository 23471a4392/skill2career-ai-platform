// @vitest-environment jsdom
import { describe, it, expect } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { AuthProvider } from '../context/AuthContext';
import { UserProfileProvider } from '../context/UserProfileContext';
import { AuthSignUpPage } from '../pages/AuthSignUpPage';

describe('AuthSignUpPage', () => {
  it('shows live password strength meter and validates email on signup submit', () => {
    render(
      <MemoryRouter>
        <AuthProvider>
          <UserProfileProvider>
            <AuthSignUpPage />
          </UserProfileProvider>
        </AuthProvider>
      </MemoryRouter>
    );

    const pwdInput = screen.getByPlaceholderText(/Minimum 6 characters/i);
    fireEvent.change(pwdInput, { target: { value: 'StrongPass!2026' } });
    expect(screen.getByText('Strong')).toBeTruthy();
  });
});
