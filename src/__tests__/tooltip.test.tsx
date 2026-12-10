// @vitest-environment jsdom
import React from 'react';
import { describe, it, expect, afterEach } from 'vitest';
import { render, screen, fireEvent, cleanup } from '@testing-library/react';
import { Tooltip } from '../components/common/Tooltip';

describe('Tooltip', () => {
  afterEach(() => {
    cleanup();
  });

  it('reveals tooltip content on mouse enter and hides on leave', () => {
    render(
      <Tooltip content="Weighted compatibility indicator" placement="bottom">
        <button type="button">Match Score</button>
      </Tooltip>
    );

    const trigger = screen.getByRole('button', { name: 'Match Score' });
    expect(screen.queryByRole('tooltip')).toBeNull();

    fireEvent.mouseEnter(trigger);
    const tip = screen.getByRole('tooltip');
    expect(tip.textContent).toBe('Weighted compatibility indicator');
    expect(trigger.getAttribute('aria-describedby')).toBe(tip.id);

    fireEvent.mouseLeave(trigger);
    expect(screen.queryByRole('tooltip')).toBeNull();
  });

  it('opens on keyboard focus and closes on Escape key', () => {
    render(
      <Tooltip content="Minimum 60% skill coverage">
        <button type="button">Readiness Info</button>
      </Tooltip>
    );

    const trigger = screen.getByRole('button', { name: 'Readiness Info' });
    fireEvent.focus(trigger);
    expect(screen.getByRole('tooltip')).toBeTruthy();

    fireEvent.keyDown(trigger, { key: 'Escape' });
    expect(screen.queryByRole('tooltip')).toBeNull();
  });
});
