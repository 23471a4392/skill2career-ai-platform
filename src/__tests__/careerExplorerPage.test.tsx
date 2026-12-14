// @vitest-environment jsdom
import React from 'react';
import { describe, it, expect, beforeEach, afterEach } from 'vitest';
import { render, screen, fireEvent, cleanup } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { CareerExplorerPage } from '../pages/CareerExplorerPage';
import { UserProfileProvider } from '../context/UserProfileContext';

describe('CareerExplorerPage sorting and pagination', () => {
  beforeEach(() => {
    localStorage.clear();
    window.scrollTo = () => {};
  });

  afterEach(() => {
    cleanup();
  });

  it('sorts alphabetically and paginates career cards cleanly', () => {
    render(
      <MemoryRouter>
        <UserProfileProvider>
          <CareerExplorerPage />
        </UserProfileProvider>
      </MemoryRouter>
    );

    const sortSelect = screen.getByLabelText('Sort careers') as HTMLSelectElement;
    fireEvent.change(sortSelect, { target: { value: 'title' } });
    expect(sortSelect.value).toBe('title');

    const headings = screen.getAllByRole('heading', { level: 3 }).map(h => h.textContent || '');
    expect(headings.length).toBeGreaterThan(0);
    const sortedCopy = [...headings].sort((a, b) => a.localeCompare(b));
    expect(headings).toEqual(sortedCopy);

    const nextBtn = screen.getByRole('button', { name: 'Next page' });
    fireEvent.click(nextBtn);
    expect(screen.getByRole('button', { name: '2' }).getAttribute('aria-current')).toBe('page');
  });
});
