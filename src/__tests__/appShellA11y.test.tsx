// @vitest-environment jsdom
import { describe, it, expect, beforeEach, afterEach } from 'vitest';
import { render, screen, cleanup } from '@testing-library/react';
import { App } from '../App';
import { localTelemetry } from '../utils/telemetry';

describe('App Shell Accessibility & Telemetry', () => {
  beforeEach(() => {
    localStorage.clear();
    localTelemetry.clearMetrics();
  });

  afterEach(() => {
    cleanup();
  });

  it('renders skip-to-main-content link targeting #main-content and records initial route telemetry', () => {
    render(<App />);
    const skipLink = screen.getByText('Skip to main content') as HTMLAnchorElement;
    expect(skipLink.getAttribute('href')).toBe('#main-content');
    expect(document.getElementById('main-content')).toBeTruthy();

    const metrics = localTelemetry.getRouteMetrics();
    expect(metrics.length).toBeGreaterThan(0);
    expect(metrics[0].visits).toBeGreaterThanOrEqual(1);
  });
});
