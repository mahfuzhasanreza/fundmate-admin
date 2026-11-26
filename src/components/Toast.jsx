import { createContext, useContext, useEffect, useMemo, useState } from "react";

const ToastContext = createContext({
  pushToast: () => {}
});

export function ToastProvider({ children }) {
  const [toasts, setToasts] = useState([]);

  const pushToast = (message, tone = "info") => {
    const id = crypto.randomUUID();
    setToasts((prev) => [...prev, { id, message, tone }]);
    setTimeout(() => {
      setToasts((prev) => prev.filter((toast) => toast.id !== id));
    }, 3500);
  };

  const value = useMemo(() => ({ pushToast }), []);

  useEffect(() => {
    const handler = (event) => {
      if (!event?.detail?.message) return;
      pushToast(event.detail.message, "error");
    };
    window.addEventListener("api-fallback", handler);
    return () => window.removeEventListener("api-fallback", handler);
  }, []);

  return (
    <ToastContext.Provider value={value}>
      {children}
      <div className="fixed bottom-6 right-6 flex flex-col gap-3 z-50">
        {toasts.map((toast) => (
          <div
            key={toast.id}
            className={`px-4 py-3 rounded-xl shadow-soft text-sm font-semibold ${
              toast.tone === "error"
                ? "bg-rose-600 text-white"
                : toast.tone === "success"
                  ? "bg-emerald-600 text-white"
                  : "bg-ink-900 text-white"
            }`}
          >
            {toast.message}
          </div>
        ))}
      </div>
    </ToastContext.Provider>
  );
}

export function useToast() {
  return useContext(ToastContext);
}
