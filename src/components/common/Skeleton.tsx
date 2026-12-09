import React from 'react';
import { cn } from '../../utils/cn';

interface SkeletonProps {
  className?: string;
}

export const SkeletonBlock: React.FC<SkeletonProps> = ({ className }) => (
  <div
    aria-hidden="true"
    className={cn('animate-pulse rounded-xl dark:bg-slate-800/80 bg-slate-200', className)}
  />
);

export const CardSkeleton: React.FC<{ lines?: number }> = ({ lines = 3 }) => (
  <div
    role="status"
    aria-label="Loading content"
    className="p-6 rounded-2xl dark:bg-slate-900 bg-white border dark:border-slate-800 border-slate-200 space-y-4"
  >
    <div className="flex items-center justify-between gap-4">
      <SkeletonBlock className="h-5 w-1/2" />
      <SkeletonBlock className="h-6 w-16 rounded-full" />
    </div>
    <div className="space-y-2">
      {Array.from({ length: lines }).map((_, idx) => (
        <SkeletonBlock
          key={idx}
          className={cn('h-3.5', idx === lines - 1 ? 'w-2/3' : 'w-full')}
        />
      ))}
    </div>
    <span className="sr-only">Loading...</span>
  </div>
);

export const TableSkeleton: React.FC<{ rows?: number; cols?: number }> = ({ rows = 5, cols = 4 }) => (
  <div
    role="status"
    aria-label="Loading table"
    className="rounded-2xl dark:bg-slate-900 bg-white border dark:border-slate-800 border-slate-200 p-4 space-y-3"
  >
    <div className="grid gap-3" style={{ gridTemplateColumns: `repeat(${cols}, minmax(0, 1fr))` }}>
      {Array.from({ length: cols }).map((_, c) => (
        <SkeletonBlock key={`h-${c}`} className="h-4 w-3/4" />
      ))}
    </div>
    {Array.from({ length: rows }).map((_, r) => (
      <div
        key={`r-${r}`}
        className="grid gap-3 pt-2 border-t dark:border-slate-800/60 border-slate-100"
        style={{ gridTemplateColumns: `repeat(${cols}, minmax(0, 1fr))` }}
      >
        {Array.from({ length: cols }).map((_, c) => (
          <SkeletonBlock key={`c-${r}-${c}`} className="h-3.5 w-full" />
        ))}
      </div>
    ))}
    <span className="sr-only">Loading table rows...</span>
  </div>
);

export const DashboardSkeleton: React.FC = () => (
  <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
    <CardSkeleton lines={2} />
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
      <CardSkeleton lines={5} />
      <CardSkeleton lines={5} />
      <CardSkeleton lines={5} />
    </div>
  </div>
);
