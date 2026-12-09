// @vitest-environment jsdom
import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import { App } from '../App';

describe('App Shell Accessibility', () => {
  it('renders skip-to-main-content link targeting #main-content landmark', () => {
    render(<App />);
    const skipLink = screen.getByText('Skip to main content') as HTMLAnchorElement;
    expect(skipLink.getAttribute('href')).toBe('#main-content');
    expect(document.getElementById('main-content')).toBeTruthy();
  });
});
