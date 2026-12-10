// @vitest-environment jsdom
import React from 'react';
import { describe, it, expect, beforeEach, afterEach } from 'vitest';
import { render, screen, fireEvent, cleanup } from '@testing-library/react';
import { CertificationsPage } from '../pages/CertificationsPage';
import { UserProfileProvider } from '../context/UserProfileContext';

describe('CertificationsPage', () => {
  beforeEach(() => {
    localStorage.clear();
  });

  afterEach(() => {
    cleanup();
  });

  it('filters certifications by difficulty and toggles domain checklist persistence', () => {
    render(
      <UserProfileProvider>
        <CertificationsPage />
      </UserProfileProvider>
    );

    const diffSelect = screen.getByLabelText('Filter by difficulty');
    fireEvent.change(diffSelect, { target: { value: 'Foundational' } });
    expect((diffSelect as HTMLSelectElement).value).toBe('Foundational');

    const countersBefore = screen.getAllByText(/0\/\d+ studied/);
    expect(countersBefore.length).toBeGreaterThan(0);

    const topicButtons = screen.getAllByRole('button').filter(b =>
      b.className.includes('text-left text-xs')
    );
    expect(topicButtons.length).toBeGreaterThan(0);
    fireEvent.click(topicButtons[0]);

    const raw = localStorage.getItem('s2c_cert_topics');
    expect(raw).toBeTruthy();
    expect(Object.values(JSON.parse(raw as string))).toContain(true);
  });

  it('shows Clear Filters button on empty results and restores certifications when clicked', () => {
    render(
      <UserProfileProvider>
        <CertificationsPage />
      </UserProfileProvider>
    );

    const searchInput = screen.getByLabelText('Search certifications');
    fireEvent.change(searchInput, { target: { value: 'zzzz-nonexistent-cert' } });

    const clearBtn = screen.getByRole('button', { name: 'Clear Filters' });
    expect(clearBtn).toBeTruthy();
    fireEvent.click(clearBtn);

    expect((searchInput as HTMLInputElement).value).toBe('');
    expect(screen.queryByRole('button', { name: 'Clear Filters' })).toBeNull();
  });
});
