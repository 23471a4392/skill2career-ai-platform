// @vitest-environment jsdom
import { describe, it, expect } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { AuthProvider } from '../context/AuthContext';
import { UserProfileProvider } from '../context/UserProfileContext';
import { StudyPlannerPage } from '../pages/StudyPlannerPage';

describe('StudyPlannerPage', () => {
  it('adds custom study tasks and toggles timer state cleanly', () => {
    render(
      <MemoryRouter>
        <AuthProvider>
          <UserProfileProvider>
            <StudyPlannerPage />
          </UserProfileProvider>
        </AuthProvider>
      </MemoryRouter>
    );

    expect(screen.getByText('Adaptive Study Planner & Focus Timer')).toBeTruthy();

    const input = screen.getByLabelText('New study task title');
    fireEvent.change(input, { target: { value: 'Review React Hooks' } });
    fireEvent.click(screen.getByRole('button', { name: /Add Task/i }));
    expect(screen.getByText(/Review React Hooks/i)).toBeTruthy();

    fireEvent.click(screen.getByRole('button', { name: /Start Focus/i }));
    expect(screen.getByRole('button', { name: /Pause/i })).toBeTruthy();
  });
});
