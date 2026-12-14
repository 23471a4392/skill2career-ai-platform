// @vitest-environment jsdom
import React from 'react';
import { describe, it, expect, afterEach } from 'vitest';
import { render, screen, cleanup } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { NotFoundPage } from '../pages/NotFoundPage';
import { APP_ROUTES } from '../constants/routes';

describe('NotFoundPage', () => {
  afterEach(() => {
    cleanup();
  });

  it('renders 404 heading and quick workspace recovery links', () => {
    render(
      <MemoryRouter initialEntries={['/missing-route']}>
        <NotFoundPage />
      </MemoryRouter>
    );

    expect(screen.getByText('404')).toBeTruthy();
    expect(screen.getByRole('link', { name: /User Dashboard/i }).getAttribute('href')).toBe(APP_ROUTES.DASHBOARD);
    expect(screen.getByRole('link', { name: /Career Explorer/i }).getAttribute('href')).toBe(APP_ROUTES.CAREERS);
    expect(screen.getByRole('link', { name: /24-Week Curriculum/i }).getAttribute('href')).toBe(APP_ROUTES.CURRICULUM);
    expect(screen.getByRole('link', { name: /Skill Diagnostics/i }).getAttribute('href')).toBe(APP_ROUTES.ASSESSMENTS);
  });
});
