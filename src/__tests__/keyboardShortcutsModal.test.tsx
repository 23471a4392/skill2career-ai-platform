// @vitest-environment jsdom
import { describe, it, expect, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import { KeyboardShortcutsModal } from '../components/common/KeyboardShortcutsModal';

describe('KeyboardShortcutsModal', () => {
  it('displays platform shortcuts inside accessible dialog when open', () => {
    render(<KeyboardShortcutsModal isOpen={true} onClose={vi.fn()} />);
    expect(screen.getByRole('dialog')).toBeTruthy();
    expect(screen.getByText('Ctrl / ⌘ + K')).toBeTruthy();
    expect(screen.getByText(/Global Search/i)).toBeTruthy();
  });
});
