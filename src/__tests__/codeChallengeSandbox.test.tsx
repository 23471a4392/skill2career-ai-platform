// @vitest-environment jsdom
import { describe, it, expect } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { CodeChallengeSandbox } from '../components/practice/CodeChallengeSandbox';

describe('CodeChallengeSandbox', () => {
  it('analyzes starter solution and displays balanced syntax and Big-O complexity', () => {
    render(<CodeChallengeSandbox />);

    fireEvent.click(screen.getByRole('button', { name: /Analyze Solution/i }));
    expect(screen.getByText('Syntax Balanced')).toBeTruthy();
    expect(screen.getByText('O(n) — Linear scan')).toBeTruthy();
  });
});
