import React from 'react';
import { CheckCircle2, Info, X, XCircle } from 'lucide-react';
import { useEco } from '../context/EcoContext';

export function ToastContainer() {
  const { toasts, dismissToast } = useEco();

  if (toasts.length === 0) return null;

  return (
    <div
      className="fixed bottom-4 right-4 z-50 flex max-w-sm flex-col gap-2 sm:bottom-6 sm:right-6"
      aria-live="polite"
    >
      {toasts.map((toast) => {
        const styles =
          toast.type === 'success'
            ? 'border-[#A7DFC0] bg-[#ECFDF3] text-[#11422B]'
            : toast.type === 'error'
              ? 'border-[#FECACA] bg-[#FEF2F2] text-[#991B1B]'
              : 'border-[#DCE3DA] bg-white text-[#172B21]';

        return (
          <div
            key={toast.id}
            className={`flex items-start gap-2.5 rounded-xl border px-4 py-3 shadow-lg transition-all ${styles}`}
          >
            {toast.type === 'success' && <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#1D8A56]" />}
            {toast.type === 'error' && <XCircle className="mt-0.5 h-4 w-4 shrink-0 text-[#DC2626]" />}
            {toast.type === 'info' && <Info className="mt-0.5 h-4 w-4 shrink-0 text-[#175B3E]" />}
            <p className="flex-1 text-sm font-medium leading-snug">{toast.text}</p>
            <button
              type="button"
              onClick={() => dismissToast(toast.id)}
              aria-label="Đóng thông báo"
              className="rounded p-0.5 opacity-70 hover:opacity-100"
            >
              <X className="h-3.5 w-3.5" />
            </button>
          </div>
        );
      })}
    </div>
  );
}
