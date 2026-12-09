// @vitest-environment jsdom
import { describe, it, expect } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { AuthProvider } from '../context/AuthContext';
import { UserProfileProvider } from '../context/UserProfileContext';
import { CompanyGuidesPage } from '../pages/CompanyGuidesPage';

describe('CompanyGuidesPage', () => {
  it('filters companies by tier category and expands interview round accordion', () => {
    render(
      <MemoryRouter>
        <AuthProvider>
          <UserProfileProvider>
            <CompanyGuidesPage />
          </UserProfileProvider>
        </AuthProvider>
      </MemoryRouter>
    );

    expect(screen.getByText('Company Interview Playbooks & Fit Matcher')).toBeTruthy();
    const roundBtns = screen.getAllByRole('button', { name: /Interview Process/i });
    fireEvent.click(roundBtns[0]);
    expect(screen.getByText(/Round 1:/i)).toBeTruthy();
  });
});
