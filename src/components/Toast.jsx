import { createContext, useCallback, useContext, useState } from 'react';
import { AlertCircle, CheckCircle2, Info, X } from 'lucide-react';

const ToastContext = createContext(null);

export function ToastProvider({ children }) {
  const [toasts, setToasts] = useState([]);

  const removeToast = useCallback((id) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  const showToast = useCallback(
    (message, type = 'success', duration = 3600) => {
      const id = `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
      setToasts((prev) => [...prev.slice(-3), { id, message, type }]);
      if (duration > 0) {
        window.setTimeout(() => {
          removeToast(id);
        }, duration);
      }
      return id;
    },
    [removeToast]
  );

  return (
    <ToastContext.Provider value={{ showToast, removeToast }}>
      {children}
      <div
        aria-live="polite"
        aria-atomic="true"
        className="fixed top-4 right-4 z-[90] flex flex-col gap-2.5 w-full max-w-sm pointer-events-none px-4 sm:px-0"
      >
        {toasts.map((toast) => {
          const isSuccess = toast.type === 'success';
          const isError = toast.type === 'error';
          const Icon = isSuccess
            ? CheckCircle2
            : isError
              ? AlertCircle
              : Info;

          const toneClasses = isSuccess
            ? 'border-emerald-200 bg-white/95 text-slate-900'
            : isError
              ? 'border-rose-200 bg-white/95 text-slate-900'
              : 'border-sky-200 bg-white/95 text-slate-900';

          const iconClasses = isSuccess
            ? 'text-emerald-600'
            : isError
              ? 'text-rose-600'
              : 'text-sky-600';

          return (
            <div
              key={toast.id}
              role="status"
              className={`pointer-events-auto animate-toast-in flex items-start gap-3 rounded-xl border p-3.5 shadow-lg backdrop-blur-md ${toneClasses}`}
            >
              <Icon className={`w-5 h-5 shrink-0 mt-0.5 ${iconClasses}`} />
              <p className="text-sm font-medium leading-snug flex-1 text-slate-800">
                {toast.message}
              </p>
              <button
                type="button"
                onClick={() => removeToast(toast.id)}
                aria-label="Xabarni yopish"
                className="text-slate-400 hover:text-slate-700 transition-colors p-0.5 rounded-md"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          );
        })}
      </div>
    </ToastContext.Provider>
  );
}

export function useToast() {
  const ctx = useContext(ToastContext);
  if (!ctx) {
    throw new Error('useToast must be used within a ToastProvider');
  }
  return ctx;
}

export default ToastProvider;
