// @vitest-environment jsdom
import { describe, it, expect } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { AuthProvider } from '../context/AuthContext';
import { UserProfileProvider } from '../context/UserProfileContext';
import { InterviewPrepPage } from '../pages/InterviewPrepPage';

describe('InterviewPrepPage', () => {
  it('toggles Coding & Big-O Lab sandbox and renders interview question banks', () => {
    render(
      <MemoryRouter>
        <AuthProvider>
          <UserProfileProvider>
            <InterviewPrepPage />
          </UserProfileProvider>
        </AuthProvider>
      </MemoryRouter>
    );

    expect(screen.getByText('Mock Interview Preparation')).toBeTruthy();
    fireEvent.click(screen.getByRole('button', { name: /Code & Big-O Lab/i }));
    expect(screen.getByText(/Static Code Quality & Complexity Analyzer/i)).toBeTruthy();
  });
});
