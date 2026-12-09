// @vitest-environment jsdom
import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { Pagination } from '../components/common/Pagination';
import { CopyButton } from '../components/common/CopyButton';

describe('Pagination & CopyButton', () => {
  it('navigates pages and disables boundary buttons appropriately', () => {
    const onPageChange = vi.fn();
    render(
      <Pagination
        currentPage={1}
        totalItems={35}
        pageSize={10}
        onPageChange={onPageChange}
      />
    );

    const prev = screen.getByLabelText('Previous page') as HTMLButtonElement;
    const next = screen.getByLabelText('Next page') as HTMLButtonElement;
    expect(prev.disabled).toBe(true);
    expect(next.disabled).toBe(false);

    fireEvent.click(next);
    expect(onPageChange).toHaveBeenCalledWith(2);
  });

  it('invokes clipboard writeText on CopyButton click', async () => {
    const writeText = vi.fn().mockResolvedValue(undefined);
    Object.assign(navigator, { clipboard: { writeText } });

    render(<CopyButton text="npm run build" label="Copy Command" />);
    fireEvent.click(screen.getByRole('button', { name: /Copy Command/i }));
    expect(writeText).toHaveBeenCalledWith('npm run build');
  });
});
