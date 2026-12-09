// @vitest-environment jsdom
import { describe, it, expect } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { AuthProvider } from '../context/AuthContext';
import { UserProfileProvider } from '../context/UserProfileContext';
import { ResumeAnalyzerPage } from '../pages/ResumeAnalyzerPage';

describe('ResumeAnalyzerPage', () => {
  it('renders ATS analyzer and populates sample resume from profile on button click', () => {
    render(
      <MemoryRouter>
        <AuthProvider>
          <UserProfileProvider>
            <ResumeAnalyzerPage />
          </UserProfileProvider>
        </AuthProvider>
      </MemoryRouter>
    );

    expect(screen.getByText('ATS Resume Compatibility Analyzer')).toBeTruthy();
    const draftBtn = screen.getByRole('button', { name: /Draft From My Profile/i });
    fireEvent.click(draftBtn);

    const textarea = screen.getByLabelText(/Paste Resume Text/i) as HTMLTextAreaElement;
    expect(textarea.value).toContain('SUMMARY');
    expect(textarea.value).toContain('SKILLS');
  });
});
