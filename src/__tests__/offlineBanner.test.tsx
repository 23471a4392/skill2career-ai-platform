// @vitest-environment jsdom
import { describe, it, expect } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { OfflineBanner } from '../components/common/OfflineBanner';

describe('OfflineBanner', () => {
  it('displays offline assurance banner when offline event fires and restores on online', () => {
    render(<OfflineBanner />);
    expect(screen.queryByRole('status')).toBeNull();

    fireEvent(window, new Event('offline'));
    expect(screen.getByRole('status').textContent).toContain('Offline Mode Active');

    fireEvent(window, new Event('online'));
    expect(screen.getByRole('status').textContent).toContain('Back online');
  });
});
