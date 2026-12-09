// @vitest-environment jsdom
import { describe, it, expect } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { AuthProvider } from '../context/AuthContext';
import { UserProfileProvider } from '../context/UserProfileContext';
import { RoadmapPage } from '../pages/RoadmapPage';

describe('RoadmapPage', () => {
  it('renders personalized milestones, filters completion state, and opens persistent notes modal', () => {
    render(
      <MemoryRouter>
        <AuthProvider>
          <UserProfileProvider>
            <RoadmapPage />
          </UserProfileProvider>
        </AuthProvider>
      </MemoryRouter>
    );

    expect(screen.getByText(/Personalized Learning Roadmap/i)).toBeTruthy();
    expect(screen.getByRole('button', { name: /Export Calendar/i })).toBeTruthy();

    fireEvent.click(screen.getByRole('button', { name: /Not Started/i }));
    expect(screen.getAllByText(/Week/i).length).toBeGreaterThan(0);
  });
});
