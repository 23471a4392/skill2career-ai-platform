// @vitest-environment jsdom
import React, { useState } from 'react';
import { describe, it, expect, beforeEach, afterEach, vi } from 'vitest';
import { render, screen, fireEvent, act, cleanup } from '@testing-library/react';
import { useDebounce } from '../hooks/useDebounce';
import { useLocalStorage } from '../hooks/useLocalStorage';
import { useMediaQuery } from '../hooks/useMediaQuery';
import { useKeyboardShortcut } from '../hooks/useKeyboardShortcut';

const DebounceProbe: React.FC<{ value: string; delay?: number }> = ({ value, delay = 200 }) => {
  const debounced = useDebounce(value, delay);
  return <span data-testid="debounced">{debounced}</span>;
};

const StorageProbe: React.FC = () => {
  const [name, setName, removeName] = useLocalStorage('hook-test-key', 'initial');
  return (
    <div>
      <span data-testid="stored">{name}</span>
      <button type="button" onClick={() => setName('updated')}>Save</button>
      <button type="button" onClick={removeName}>Clear</button>
    </div>
  );
};

const ShortcutProbe: React.FC<{ onTrigger: () => void }> = ({ onTrigger }) => {
  const [enabled, setEnabled] = useState(true);
  useKeyboardShortcut({ key: 'k', ctrlOrMeta: true, enabled }, onTrigger);
  return (
    <div>
      <input aria-label="Editor input" />
      <button type="button" onClick={() => setEnabled(e => !e)}>Toggle</button>
    </div>
  );
};

const MediaProbe: React.FC<{ query: string }> = ({ query }) => {
  const matches = useMediaQuery(query);
  return <span data-testid="media-match">{matches ? 'true' : 'false'}</span>;
};

describe('Custom React Hooks Suite', () => {
  beforeEach(() => {
    localStorage.clear();
  });

  afterEach(() => {
    cleanup();
    vi.useRealTimers();
    vi.restoreAllMocks();
  });

  it('debounces rapid value changes using fake timers', () => {
    vi.useFakeTimers();
    const { rerender } = render(<DebounceProbe value="a" delay={150} />);
    expect(screen.getByTestId('debounced').textContent).toBe('a');

    rerender(<DebounceProbe value="ab" delay={150} />);
    rerender(<DebounceProbe value="abc" delay={150} />);
    expect(screen.getByTestId('debounced').textContent).toBe('a');

    act(() => {
      vi.advanceTimersByTime(160);
    });
    expect(screen.getByTestId('debounced').textContent).toBe('abc');
  });

  it('persists and clears JSON values via useLocalStorage', () => {
    render(<StorageProbe />);
    expect(screen.getByTestId('stored').textContent).toBe('initial');

    fireEvent.click(screen.getByText('Save'));
    expect(screen.getByTestId('stored').textContent).toBe('updated');
    expect(JSON.parse(localStorage.getItem('hook-test-key') as string)).toBe('updated');

    fireEvent.click(screen.getByText('Clear'));
    expect(screen.getByTestId('stored').textContent).toBe('initial');
    expect(localStorage.getItem('hook-test-key')).toBeNull();
  });

  it('responds to window.matchMedia changes in useMediaQuery', () => {
    let changeHandler: ((e: MediaQueryListEvent) => void) | undefined;
    Object.defineProperty(window, 'matchMedia', {
      writable: true,
      value: vi.fn().mockImplementation((query: string) => ({
        matches: true,
        media: query,
        addEventListener: (_: string, cb: (e: MediaQueryListEvent) => void) => {
          changeHandler = cb;
        },
        removeEventListener: vi.fn(),
      })),
    });

    render(<MediaProbe query="(min-width: 768px)" />);
    expect(screen.getByTestId('media-match').textContent).toBe('true');

    act(() => {
      changeHandler?.({ matches: false } as MediaQueryListEvent);
    });
    expect(screen.getByTestId('media-match').textContent).toBe('false');
  });

  it('fires ctrlOrMeta shortcut when enabled and stops when disabled', () => {
    const spy = vi.fn();
    render(<ShortcutProbe onTrigger={spy} />);

    fireEvent.keyDown(window, { key: 'k', ctrlKey: true });
    expect(spy).toHaveBeenCalledTimes(1);

    fireEvent.click(screen.getByText('Toggle'));
    fireEvent.keyDown(window, { key: 'k', ctrlKey: true });
    expect(spy).toHaveBeenCalledTimes(1);
  });
});
