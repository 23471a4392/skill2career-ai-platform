import React from 'react';
import { cn } from '../../utils/cn';

interface SparklineProps {
  values: number[];
  height?: number;
  strokeColor?: string;
  label?: string;
}

export const Sparkline: React.FC<SparklineProps> = ({
  values,
  height = 56,
  strokeColor = '#9333ea',
  label = 'Trend sparkline chart',
}) => {
  if (!values || values.length === 0) return null;
  const width = 240;
  const min = Math.min(...values);
  const max = Math.max(...values);
  const range = Math.max(1, max - min);

  const points = values
    .map((v, i) => {
      const x = values.length === 1 ? width / 2 : (i / (values.length - 1)) * (width - 16) + 8;
      const y = height - 8 - ((v - min) / range) * (height - 16);
      return `${x.toFixed(1)},${y.toFixed(1)}`;
    })
    .join(' ');

  return (
    <svg
      role="img"
      aria-label={label}
      viewBox={`0 0 ${width} ${height}`}
      className="w-full overflow-visible"
    >
      <polyline
        fill="none"
        stroke={strokeColor}
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        points={points}
      />
    </svg>
  );
};

export interface HorizontalBarItem {
  label: string;
  value: number;
  maxValue?: number;
  hint?: string;
}

export const HorizontalBarList: React.FC<{
  items: HorizontalBarItem[];
  className?: string;
}> = ({ items, className }) => (
  <div className={cn('space-y-3', className)}>
    {items.map(item => {
      const pct = Math.min(100, Math.max(0, Math.round((item.value / (item.maxValue || 100)) * 100)));
      return (
        <div key={item.label} className="space-y-1">
          <div className="flex items-center justify-between text-xs">
            <span className="font-semibold text-slate-700 dark:text-slate-200">{item.label}</span>
            <span className="font-bold text-slate-900 dark:text-white">
              {item.hint ?? `${pct}%`}
            </span>
          </div>
          <div
            role="progressbar"
            aria-valuenow={pct}
            aria-valuemin={0}
            aria-valuemax={100}
            aria-label={item.label}
            className="h-2 rounded-full dark:bg-slate-800 bg-slate-200 overflow-hidden"
          >
            <div
              className="h-full rounded-full bg-gradient-to-r from-purple-600 to-amber-500 transition-all duration-300"
              style={{ width: `${pct}%` }}
            />
          </div>
        </div>
      );
    })}
  </div>
);
