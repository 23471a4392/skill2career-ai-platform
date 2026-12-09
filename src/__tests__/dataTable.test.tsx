// @vitest-environment jsdom
import { describe, it, expect } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { DataTable, DataTableColumn } from '../components/common/DataTable';

interface SampleRow extends Record<string, unknown> {
  id: string;
  name: string;
  salary: number;
}

const ROWS: SampleRow[] = [
  { id: '1', name: 'Data Analyst', salary: 8 },
  { id: '2', name: 'ML Engineer', salary: 18 },
  { id: '3', name: 'Frontend Dev', salary: 12 },
];

const COLUMNS: DataTableColumn<SampleRow>[] = [
  { key: 'name', header: 'Role', sortable: true },
  { key: 'salary', header: 'Salary (LPA)', sortable: true, align: 'right' },
];

describe('DataTable', () => {
  it('filters rows by search query and sorts numeric columns on header click', () => {
    render(
      <DataTable
        data={ROWS}
        columns={COLUMNS}
        rowKey={r => r.id}
        searchableKeys={['name']}
        searchPlaceholder="Search roles"
      />
    );

    const sortBtn = screen.getByRole('button', { name: /Salary \(LPA\)/i });
    fireEvent.click(sortBtn); // asc
    const cellsAsc = screen.getAllByRole('cell');
    expect(cellsAsc[0].textContent).toBe('Data Analyst');

    fireEvent.click(sortBtn); // desc
    const cellsDesc = screen.getAllByRole('cell');
    expect(cellsDesc[0].textContent).toBe('ML Engineer');

    const input = screen.getByPlaceholderText('Search roles');
    fireEvent.change(input, { target: { value: 'Frontend' } });
    expect(screen.getByText('Frontend Dev')).toBeTruthy();
    expect(screen.queryByText('ML Engineer')).toBeNull();
  });
});
