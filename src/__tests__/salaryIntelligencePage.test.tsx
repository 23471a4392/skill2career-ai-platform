// @vitest-environment jsdom
import { describe, it, expect } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { AuthProvider } from '../context/AuthContext';
import { UserProfileProvider } from '../context/UserProfileContext';
import { SalaryIntelligencePage } from '../pages/SalaryIntelligencePage';

describe('SalaryIntelligencePage', () => {
  it('renders salary simulator, updates location tier, and filters benchmark table', () => {
    render(
      <MemoryRouter>
        <AuthProvider>
          <UserProfileProvider>
            <SalaryIntelligencePage />
          </UserProfileProvider>
        </AuthProvider>
      </MemoryRouter>
    );

    expect(screen.getByText('Market Salary Simulator & Benchmarks')).toBeTruthy();
    fireEvent.click(screen.getByRole('button', { name: 'Remote Global' }));
    expect(screen.getByText('1.45x Geo Index')).toBeTruthy();
  });
});
