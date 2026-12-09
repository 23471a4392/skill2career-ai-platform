// @vitest-environment jsdom
import { describe, it, expect } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { AuthProvider } from '../context/AuthContext';
import { UserProfileProvider } from '../context/UserProfileContext';
import { MentorshipPage } from '../pages/MentorshipPage';

describe('MentorshipPage', () => {
  it('displays matched mentors and completes 1:1 booking modal workflow', () => {
    render(
      <MemoryRouter>
        <AuthProvider>
          <UserProfileProvider>
            <MentorshipPage />
          </UserProfileProvider>
        </AuthProvider>
      </MemoryRouter>
    );

    expect(screen.getByText('Connect With Industry Mentors')).toBeTruthy();
    const bookButtons = screen.getAllByRole('button', { name: /Book 1:1 Session/i });
    fireEvent.click(bookButtons[0]);

    fireEvent.click(screen.getByRole('button', { name: /Confirm Booking/i }));
    expect(screen.getByText(/Your Scheduled Sessions/i)).toBeTruthy();
  });
});
