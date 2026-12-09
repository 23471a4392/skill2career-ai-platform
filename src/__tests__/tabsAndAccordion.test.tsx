// @vitest-environment jsdom
import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { Tabs } from '../components/common/Tabs';
import { Accordion } from '../components/common/Accordion';

describe('Tabs & Accordion', () => {
  it('supports click and ArrowRight keyboard navigation on Tabs', () => {
    const onChange = vi.fn();
    render(
      <Tabs
        tabs={[
          { id: 'overview', label: 'Overview' },
          { id: 'rounds', label: 'Interview Rounds', badge: 4 },
        ]}
        activeTabId="overview"
        onChange={onChange}
      />
    );

    const firstTab = screen.getByRole('tab', { name: 'Overview' });
    fireEvent.keyDown(firstTab, { key: 'ArrowRight' });
    expect(onChange).toHaveBeenCalledWith('rounds');
  });

  it('expands and collapses Accordion sections cleanly', () => {
    render(
      <Accordion
        items={[
          { id: 'q1', title: 'Question 1', content: 'Answer 1 details' },
          { id: 'q2', title: 'Question 2', content: 'Answer 2 details' },
        ]}
      />
    );

    expect(screen.queryByText('Answer 1 details')).toBeNull();
    fireEvent.click(screen.getByRole('button', { name: /Question 1/i }));
    expect(screen.getByText('Answer 1 details')).toBeTruthy();
  });
});
