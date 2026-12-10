// @vitest-environment jsdom
import React from 'react';
import { describe, it, expect, beforeEach, afterEach } from 'vitest';
import { render, screen, fireEvent, cleanup } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { ResourcesPage } from '../pages/ResourcesPage';
import { UserProfileProvider } from '../context/UserProfileContext';

describe('ResourcesPage pagination and language sync', () => {
  beforeEach(() => {
    localStorage.clear();
    window.scrollTo = () => {};
  });

  afterEach(() => {
    cleanup();
  });

  it('paginates across resources when All languages are selected', () => {
    render(
      <MemoryRouter>
        <UserProfileProvider>
          <ResourcesPage />
        </UserProfileProvider>
      </MemoryRouter>
    );

    const allLangTab = screen.getByRole('button', { name: /All Languages/i });
    fireEvent.click(allLangTab);

    const nextPageBtn = screen.getByRole('button', { name: /Next page/i });
    expect(nextPageBtn).toBeTruthy();

    fireEvent.click(nextPageBtn);
    expect(screen.getByRole('button', { name: '2' }).getAttribute('aria-current')).toBe('page');
  });
});
