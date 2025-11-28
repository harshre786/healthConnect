import React, { createContext, useCallback, useContext, useMemo, useState } from "react";

const ToastContext = createContext(null);

const TOAST_DURATION = 4000;

const typeStyles = {
  success: "bg-emerald-500 text-white",
  error: "bg-rose-500 text-white",
  warning: "bg-amber-500 text-white",
  info: "bg-slate-700 text-white",
};

const generateId = () => {
  if (typeof crypto !== "undefined" && crypto.randomUUID) {
    return crypto.randomUUID();
  }
  return `${Date.now()}-${Math.random().toString(16).slice(2)}`;
};

export function ToastProvider({ children }) {
  const [toasts, setToasts] = useState([]);

  const removeToast = useCallback((id) => {
    setToasts((current) => current.filter((toast) => toast.id !== id));
  }, []);

  const showToast = useCallback(
    ({ message, title, type = "info", duration = TOAST_DURATION }) => {
      if (!message && !title) return;
      const id = generateId();
      setToasts((current) => [
        ...current,
        {
          id,
          title,
          message,
          type,
        },
      ]);

      if (duration > 0) {
        setTimeout(() => removeToast(id), duration);
      }
    },
    [removeToast]
  );

  const value = useMemo(
    () => ({
      showToast,
      dismissToast: removeToast,
    }),
    [showToast, removeToast]
  );

  return (
    <ToastContext.Provider value={value}>
      {children}
      <div className="fixed top-4 right-4 z-[1000] flex flex-col gap-3 max-w-sm w-full pointer-events-none">
        {toasts.map((toast) => {
          const toastStyle = typeStyles[toast.type] || typeStyles.info;
          return (
            <div
              key={toast.id}
              className={`pointer-events-auto shadow-lg rounded-xl px-4 py-3 border border-white/10 backdrop-blur bg-opacity-90 transition transform`}
            >
              <div className={`rounded-lg px-4 py-3 ${toastStyle}`}>
                {toast.title && <p className="font-semibold text-sm mb-1">{toast.title}</p>}
                {toast.message && <p className="text-sm leading-snug">{toast.message}</p>}
              </div>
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
    throw new Error("useToast must be used within a ToastProvider");
  }
  return ctx;
}
