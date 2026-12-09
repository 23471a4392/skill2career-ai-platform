import React from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { cn } from '../../utils/cn';

interface PaginationProps {
  currentPage: number;
  totalItems: number;
  pageSize: number;
  onPageChange: (page: number) => void;
  className?: string;
}

export const Pagination: React.FC<PaginationProps> = ({
  currentPage,
  totalItems,
  pageSize,
  onPageChange,
  className,
}) => {
  const totalPages = Math.max(1, Math.ceil(totalItems / pageSize));
  if (totalPages <= 1) return null;

  const safeCurrent = Math.min(Math.max(1, currentPage), totalPages);
  const start = Math.max(1, safeCurrent - 2);
  const end = Math.min(totalPages, start + 4);
  const pages: number[] = [];
  for (let p = start; p <= end; p++) {
    pages.push(p);
  }

  return (
    <nav aria-label="Pagination" className={cn('flex items-center justify-between gap-4 pt-4', className)}>
      <span className="text-xs text-slate-500 dark:text-slate-400">
        Page <strong className="text-slate-900 dark:text-white">{safeCurrent}</strong> of {totalPages} ({totalItems} items)
      </span>
      <div className="flex items-center gap-1.5">
        <button
          type="button"
          onClick={() => onPageChange(safeCurrent - 1)}
          disabled={safeCurrent <= 1}
          aria-label="Previous page"
          className="p-2 rounded-xl border dark:border-slate-800 border-slate-200 dark:bg-slate-900 bg-white text-slate-700 dark:text-slate-200 disabled:opacity-40 hover:bg-slate-100 dark:hover:bg-slate-800 transition"
        >
          <ChevronLeft className="w-4 h-4" />
        </button>

        {pages.map(pageNum => (
          <button
            key={pageNum}
            type="button"
            onClick={() => onPageChange(pageNum)}
            aria-current={pageNum === safeCurrent ? 'page' : undefined}
            className={cn(
              'min-w-[34px] h-[34px] px-2.5 rounded-xl text-xs font-bold transition',
              pageNum === safeCurrent
                ? 'bg-purple-600 text-white shadow-sm'
                : 'border dark:border-slate-800 border-slate-200 dark:bg-slate-900 bg-white text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800'
            )}
          >
            {pageNum}
          </button>
        ))}

        <button
          type="button"
          onClick={() => onPageChange(safeCurrent + 1)}
          disabled={safeCurrent >= totalPages}
          aria-label="Next page"
          className="p-2 rounded-xl border dark:border-slate-800 border-slate-200 dark:bg-slate-900 bg-white text-slate-700 dark:text-slate-200 disabled:opacity-40 hover:bg-slate-100 dark:hover:bg-slate-800 transition"
        >
          <ChevronRight className="w-4 h-4" />
        </button>
      </div>
    </nav>
  );
};
