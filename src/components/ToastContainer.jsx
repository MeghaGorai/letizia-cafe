import React from 'react';
import { CheckCircle2, AlertCircle, Info, X } from 'lucide-react';
import { useCafe } from '../context/CafeContext';

export default function ToastContainer() {
  const { toasts, dismissToast } = useCafe();

  if (toasts.length === 0) return null;

  return (
    <div className="fixed bottom-5 right-5 z-50 flex flex-col gap-2.5 max-w-sm w-full pointer-events-none px-4 sm:px-0">
      {toasts.map((toast) => {
        const isError = toast.type === 'error';
        const isInfo = toast.type === 'info';
        return (
          <div
            key={toast.id}
            className={`pointer-events-auto flex items-start gap-3 px-4 py-3.5 rounded-xl shadow-lg border backdrop-blur-md transition-all duration-300 ${
              isError
                ? 'bg-[#FAF6F0] text-[#2C1E16] border-[#C86D51]'
                : isInfo
                ? 'bg-[#F2EAE0] text-[#2C1E16] border-[#2C1E16]/40'
                : 'bg-[#FAF6F0] text-[#2C1E16] border-[#2C1E16]/50'
            }`}
          >
            {isError ? (
              <AlertCircle className="w-5 h-5 text-[#2C1E16] shrink-0 mt-0.5" />
            ) : isInfo ? (
              <Info className="w-5 h-5 text-[#2C1E16] shrink-0 mt-0.5" />
            ) : (
              <CheckCircle2 className="w-5 h-5 text-[#2C1E16] shrink-0 mt-0.5" />
            )}
            <p className="text-sm font-medium leading-snug flex-1">
              {toast.message}
            </p>
            <button
              onClick={() => dismissToast(toast.id)}
              className="text-[#2C1E16]/60 hover:text-[#2C1E16] transition-colors"
              aria-label="Dismiss notification"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        );
      })}
    </div>
  );
}
