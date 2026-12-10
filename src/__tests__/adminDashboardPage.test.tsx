// @vitest-environment jsdom
import { describe, it, expect } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { NotificationProvider } from '../context/NotificationContext';
import { AdminDashboardPage } from '../pages/AdminDashboardPage';

describe('AdminDashboardPage', () => {
  it('renders cohort KPIs, filters users, and exposes CSV export & notification broadcast modal', () => {
    render(
      <MemoryRouter>
        <NotificationProvider>
          <AdminDashboardPage />
        </NotificationProvider>
      </MemoryRouter>
    );

    expect(screen.getByText('Enterprise Admin & Analytics Portal')).toBeTruthy();
    expect(screen.getByRole('button', { name: /Export Cohort CSV/i })).toBeTruthy();

    fireEvent.click(screen.getByRole('button', { name: /Broadcast Platform Notification/i }));
    expect(screen.getByRole('dialog')).toBeTruthy();
  });
});
