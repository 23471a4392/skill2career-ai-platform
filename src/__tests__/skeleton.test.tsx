// @vitest-environment jsdom
import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import { CardSkeleton, TableSkeleton, DashboardSkeleton } from '../components/common/Skeleton';

describe('Skeleton Components', () => {
  it('renders accessible loading status indicators for cards, tables, and dashboard', () => {
    const { container } = render(
      <div>
        <CardSkeleton lines={4} />
        <TableSkeleton rows={3} cols={3} />
        <DashboardSkeleton />
      </div>
    );

    expect(screen.getAllByRole('status').length).toBeGreaterThanOrEqual(3);
    expect(container.querySelectorAll('.animate-pulse').length).toBeGreaterThan(10);
  });
});
