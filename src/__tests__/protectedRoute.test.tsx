// @vitest-environment jsdom
import React from 'react';
import { describe, it, expect, beforeEach, afterEach } from 'vitest';
import { render, screen, fireEvent, cleanup } from '@testing-library/react';
import { MemoryRouter, Route, Routes } from 'react-router-dom';
import { ProtectedRoute } from '../components/common/ProtectedRoute';
import { APP_ROUTES } from '../constants/routes';
import { AuthProvider, useAuth } from '../context/AuthContext';
import { UserProfileProvider } from '../context/UserProfileContext';

const LogoutHelper: React.FC = () => {
  const { logout } = useAuth();
  return <button type="button" onClick={logout}>Force Logout</button>;
};

describe('ProtectedRoute', () => {
  beforeEach(() => {
    localStorage.clear();
  });

  afterEach(() => {
    cleanup();
  });

  it('renders protected content when authenticated and role is allowed', () => {
    render(
      <MemoryRouter initialEntries={['/dashboard']}>
        <AuthProvider>
          <UserProfileProvider>
            <Routes>
              <Route
                path="/dashboard"
                element={
                  <ProtectedRoute allowedRoles={['student', 'admin']}>
                    <div>Secret Dashboard Content</div>
                  </ProtectedRoute>
                }
              />
            </Routes>
          </UserProfileProvider>
        </AuthProvider>
      </MemoryRouter>
    );

    expect(screen.getByText('Secret Dashboard Content')).toBeTruthy();
  });

  it('redirects unauthenticated sessions to login when logged out', () => {
    render(
      <MemoryRouter initialEntries={['/dashboard']}>
        <AuthProvider>
          <UserProfileProvider>
            <Routes>
              <Route
                path="/dashboard"
                element={
                  <ProtectedRoute requireAuth>
                    <div>Secret Dashboard Content</div>
                    <LogoutHelper />
                  </ProtectedRoute>
                }
              />
              <Route path={APP_ROUTES.LOGIN} element={<div>Login Screen</div>} />
            </Routes>
          </UserProfileProvider>
        </AuthProvider>
      </MemoryRouter>
    );

    expect(screen.getByText('Secret Dashboard Content')).toBeTruthy();
    fireEvent.click(screen.getByText('Force Logout'));
    expect(screen.getByText('Login Screen')).toBeTruthy();
  });

  it('blocks unauthorized role with restricted message', () => {
    render(
      <MemoryRouter initialEntries={['/admin']}>
        <AuthProvider>
          <UserProfileProvider>
            <Routes>
              <Route
                path="/admin"
                element={
                  <ProtectedRoute allowedRoles={['admin']}>
                    <div>Admin Console</div>
                  </ProtectedRoute>
                }
              />
            </Routes>
          </UserProfileProvider>
        </AuthProvider>
      </MemoryRouter>
    );

    expect(screen.getByText('Restricted Workspace Access')).toBeTruthy();
  });
});
