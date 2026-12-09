// @vitest-environment jsdom
import { describe, it, expect } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { CurriculumExplorerPage } from '../pages/CurriculumExplorerPage';

describe('CurriculumExplorerPage', () => {
  it('displays 15 curriculum tracks, searches topics, and paginates weeks', () => {
    render(
      <MemoryRouter>
        <CurriculumExplorerPage />
      </MemoryRouter>
    );

    expect(screen.getByText('Deep-Dive Curriculum Explorer')).toBeTruthy();
    const searchInput = screen.getByPlaceholderText(/Search topics across all 15 tracks/i);
    fireEvent.change(searchInput, { target: { value: 'Scalability' } });
    expect(screen.getByText(/Topic Search Matches/i)).toBeTruthy();

    fireEvent.click(screen.getByLabelText('Next page'));
    expect(screen.getByText('Week 5')).toBeTruthy();
  });
});
