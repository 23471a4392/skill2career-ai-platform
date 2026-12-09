// @vitest-environment jsdom
import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { Sparkline, HorizontalBarList } from '../components/common/MiniCharts';
import { Breadcrumbs } from '../components/common/Breadcrumbs';

describe('MiniCharts & Breadcrumbs', () => {
  it('renders accessible SVG Sparkline and HorizontalBarList', () => {
    render(
      <div>
        <Sparkline values={[40, 55, 70, 88]} label="Readiness Trajectory" />
        <HorizontalBarList items={[{ label: 'SQL', value: 80 }]} />
      </div>
    );

    expect(screen.getByRole('img', { name: 'Readiness Trajectory' })).toBeTruthy();
    expect(screen.getByRole('progressbar', { name: 'SQL' }).getAttribute('aria-valuenow')).toBe('80');
  });

  it('renders Breadcrumbs with navigation links and active page', () => {
    render(
      <MemoryRouter>
        <Breadcrumbs items={[{ label: 'Careers', to: '/careers' }, { label: 'Data Analyst' }]} />
      </MemoryRouter>
    );

    expect(screen.getByText('Dashboard')).toBeTruthy();
    expect(screen.getByText('Data Analyst').getAttribute('aria-current')).toBe('page');
  });
});
