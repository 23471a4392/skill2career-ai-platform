import React from 'react';
import { CheckCircle2, AlertCircle, AlertTriangle, Info, X } from 'lucide-react';
import { useToast, ToastVariant } from '../../context/ToastContext';

const VARIANT_STYLES: Record<ToastVariant, { border: string; iconBg: string; Icon: React.FC<{ className?: string }> }> = {
  success: {
    border: 'dark:border-emerald-500/40 border-emerald-200',
    iconBg: 'bg-emerald-500/15 text-emerald-500',
    Icon: CheckCircle2,
  },
  error: {
    border: 'dark:border-rose-500/40 border-rose-200',
    iconBg: 'bg-rose-500/15 text-rose-500',
    Icon: AlertCircle,
  },
  warning: {
    border: 'dark:border-amber-500/40 border-amber-200',
    iconBg: 'bg-amber-500/15 text-amber-500',
    Icon: AlertTriangle,
  },
  info: {
    border: 'dark:border-purple-500/40 border-purple-200',
    iconBg: 'bg-purple-500/15 text-purple-500',
    Icon: Info,
  },
};

export const ToastContainer: React.FC = () => {
  const { toasts, dismissToast } = useToast();

  if (toasts.length === 0) return null;

  return (
    <div
      aria-live="polite"
      aria-label="Notifications"
      className="fixed bottom-4 right-4 z-50 flex flex-col gap-2.5 max-w-sm w-full pointer-events-none px-4 sm:px-0"
    >
      {toasts.map(toast => {
        const style = VARIANT_STYLES[toast.variant];
        const IconComponent = style.Icon;

        return (
          <div
            key={toast.id}
            role="status"
            className={`pointer-events-auto flex items-start gap-3 p-3.5 rounded-2xl dark:bg-slate-900/95 bg-white/95 backdrop-blur-md border ${style.border} shadow-xl transition-all duration-200`}
          >
            <div className={`p-2 rounded-xl shrink-0 ${style.iconBg}`}>
              <IconComponent className="w-4 h-4" />
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-xs font-bold text-slate-900 dark:text-white leading-snug">
                {toast.title}
              </p>
              {toast.message && (
                <p className="text-[11px] text-slate-600 dark:text-slate-400 mt-0.5 leading-relaxed">
                  {toast.message}
                </p>
              )}
              {toast.actionLabel && toast.onAction && (
                <button
                  type="button"
                  onClick={() => {
                    toast.onAction?.();
                    dismissToast(toast.id);
                  }}
                  className="mt-2 text-[11px] font-bold text-purple-600 dark:text-purple-400 hover:underline"
                >
                  {toast.actionLabel}
                </button>
              )}
            </div>
            <button
              type="button"
              onClick={() => dismissToast(toast.id)}
              aria-label={`Dismiss ${toast.title}`}
              className="p-1 rounded-lg text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 transition shrink-0"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          </div>
        );
      })}
    </div>
  );
};
