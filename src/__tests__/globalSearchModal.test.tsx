// @vitest-environment jsdom
import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { GlobalSearchModal } from '../components/common/GlobalSearchModal';

describe('GlobalSearchModal', () => {
  it('searches across careers, mentors, resources, and closes on Escape', () => {
    const onClose = vi.fn();
    render(
      <MemoryRouter>
        <GlobalSearchModal isOpen={true} onClose={onClose} />
      </MemoryRouter>
    );

    const input = screen.getByPlaceholderText(/Search careers, skills/i);
    fireEvent.change(input, { target: { value: 'Flipkart' } });
    expect(screen.getByText(/Ananya Deshmukh/i)).toBeTruthy();

    fireEvent.keyDown(window, { key: 'Escape' });
    expect(onClose).toHaveBeenCalledTimes(1);
  });
});
