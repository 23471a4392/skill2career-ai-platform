// @vitest-environment jsdom
import React from 'react';
import { describe, it, expect, vi, afterEach } from 'vitest';
import { render, screen, fireEvent, cleanup } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { CareerComparisonPage } from '../pages/CareerComparisonPage';
import { UserProfileProvider } from '../context/UserProfileContext';

describe('CareerComparisonPage', () => {
  afterEach(() => {
    cleanup();
    vi.restoreAllMocks();
  });

  it('renders 3 comparison columns and exports valid CSV matrix on click', () => {
    const createObjectUrlSpy = vi.fn(() => 'blob:mock-csv');
    const revokeObjectUrlSpy = vi.fn();
    Object.defineProperty(URL, 'createObjectURL', { value: createObjectUrlSpy, writable: true });
    Object.defineProperty(URL, 'revokeObjectURL', { value: revokeObjectUrlSpy, writable: true });

    render(
      <MemoryRouter>
        <UserProfileProvider>
          <CareerComparisonPage />
        </UserProfileProvider>
      </MemoryRouter>
    );

    expect(screen.getByText('Career Comparison Matrix')).toBeTruthy();
    expect(screen.getAllByRole('combobox').length).toBe(3);

    const exportBtn = screen.getByRole('button', { name: /Export Comparison CSV/i });
    fireEvent.click(exportBtn);

    expect(createObjectUrlSpy).toHaveBeenCalledTimes(1);
    expect(revokeObjectUrlSpy).toHaveBeenCalledWith('blob:mock-csv');
  });
});
