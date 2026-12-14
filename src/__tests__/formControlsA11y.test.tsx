// @vitest-environment jsdom
import React from 'react';
import { describe, it, expect, afterEach } from 'vitest';
import { render, screen, cleanup } from '@testing-library/react';
import { Input } from '../components/common/Input';
import { Select } from '../components/common/Select';

describe('Form Controls A11y (Input & Select)', () => {
  afterEach(() => {
    cleanup();
  });

  it('links unique useId labels and error alerts with aria-invalid on Input', () => {
    render(
      <>
        <Input label="Email Address" error="Invalid email format" />
        <Input label="Email Address" helperText="Used for alerts only" />
      </>
    );

    const inputs = screen.getAllByLabelText('Email Address');
    expect(inputs.length).toBe(2);
    expect(inputs[0].id).not.toBe(inputs[1].id);
    expect(inputs[0].getAttribute('aria-invalid')).toBe('true');

    const errorNode = screen.getByRole('alert');
    expect(errorNode.textContent).toBe('Invalid email format');
    expect(inputs[0].getAttribute('aria-describedby')).toBe(errorNode.id);
    expect(inputs[1].getAttribute('aria-describedby')).toContain('-helper');
  });

  it('links unique useId and aria-describedby on Select', () => {
    render(
      <Select
        label="Preferred Language"
        error="Selection required"
        options={[
          { value: 'English', label: 'English' },
          { value: 'Telugu', label: 'Telugu' },
        ]}
      />
    );

    const select = screen.getByLabelText('Preferred Language');
    const alert = screen.getByRole('alert');
    expect(select.getAttribute('aria-invalid')).toBe('true');
    expect(select.getAttribute('aria-describedby')).toBe(alert.id);
  });
});
