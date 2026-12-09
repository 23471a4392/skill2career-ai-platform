// @vitest-environment jsdom
import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { Footer } from '../components/common/Footer';

describe('Footer Navigation', () => {
  it('links to core platform pages and new analytics, curriculum, and mentorship routes', () => {
    render(
      <MemoryRouter>
        <Footer />
      </MemoryRouter>
    );

    expect(screen.getByRole('link', { name: 'Salary Intelligence' }).getAttribute('href')).toBe('/salaries');
    expect(screen.getByRole('link', { name: 'ATS Resume Analyzer' }).getAttribute('href')).toBe('/resume-analyzer');
    expect(screen.getByRole('link', { name: 'Mentorship Hub' }).getAttribute('href')).toBe('/mentors');
  });
});
