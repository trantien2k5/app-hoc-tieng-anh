import React from 'react';
import { AlertCircle, CheckCircle2, Info, X } from 'lucide-react';

export interface ToastItem {
  id: string;
  message: string;
  type: 'success' | 'info' | 'warning';
}

interface Props {
  toasts: ToastItem[];
  onDismiss: (id: string) => void;
}

export const ToastContainer: React.FC<Props> = ({ toasts, onDismiss }) => {
  if (toasts.length === 0) return null;

  return (
    <div
      className="pointer-events-none fixed inset-x-0 top-16 z-50 flex flex-col items-center gap-2 px-4 sm:inset-x-auto sm:right-5 sm:top-20 sm:items-end"
      aria-live="polite"
    >
      {toasts.map((t) => {
        const style =
          t.type === 'success'
            ? 'border-emerald-300 bg-emerald-50 text-emerald-950'
            : t.type === 'warning'
              ? 'border-amber-300 bg-amber-50 text-amber-950'
              : 'border-blue-300 bg-blue-50 text-blue-950';

        const Icon =
          t.type === 'success' ? CheckCircle2 : t.type === 'warning' ? AlertCircle : Info;

        return (
          <div
            key={t.id}
            className={`pointer-events-auto animate-fade-up flex max-w-sm items-center gap-2.5 rounded-2xl border px-4 py-2.5 text-xs font-bold shadow-lg ${style}`}
          >
            <Icon className="h-4 w-4 shrink-0" />
            <span className="flex-1">{t.message}</span>
            <button
              onClick={() => onDismiss(t.id)}
              className="rounded-md p-0.5 opacity-60 hover:opacity-100"
              aria-label="Đóng thông báo"
            >
              <X className="h-3.5 w-3.5" />
            </button>
          </div>
        );
      })}
    </div>
  );
};
