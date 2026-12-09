import React from 'react';
import { Link } from 'react-router-dom';
import { ChevronRight, Home } from 'lucide-react';

export interface BreadcrumbItem {
  label: string;
  to?: string;
}

export const Breadcrumbs: React.FC<{ items: BreadcrumbItem[] }> = ({ items }) => (
  <nav aria-label="Breadcrumb" className="flex items-center flex-wrap gap-1.5 text-xs text-slate-500 dark:text-slate-400 mb-4">
    <Link
      to="/dashboard"
      className="inline-flex items-center gap-1 hover:text-purple-600 dark:hover:text-purple-400 transition"
    >
      <Home className="w-3.5 h-3.5" />
      <span>Dashboard</span>
    </Link>
    {items.map((item, idx) => (
      <React.Fragment key={item.label}>
        <ChevronRight className="w-3.5 h-3.5 opacity-50" />
        {item.to && idx < items.length - 1 ? (
          <Link to={item.to} className="hover:text-purple-600 dark:hover:text-purple-400 transition font-medium">
            {item.label}
          </Link>
        ) : (
          <span aria-current="page" className="font-bold text-slate-800 dark:text-slate-100">
            {item.label}
          </span>
        )}
      </React.Fragment>
    ))}
  </nav>
);
