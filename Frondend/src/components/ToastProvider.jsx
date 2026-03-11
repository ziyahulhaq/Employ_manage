import { createContext, useContext, useMemo, useState } from "react";
import { FaCheckCircle, FaInfoCircle, FaTimesCircle } from "react-icons/fa";

const ToastContext = createContext(null);

const toastStyles = {
  success: {
    icon: <FaCheckCircle className="text-emerald-500" />,
    border: "border-emerald-200",
  },
  error: {
    icon: <FaTimesCircle className="text-rose-500" />,
    border: "border-rose-200",
  },
  info: {
    icon: <FaInfoCircle className="text-sky-500" />,
    border: "border-sky-200",
  },
};

export const ToastProvider = ({ children }) => {
  const [toasts, setToasts] = useState([]);

  const showToast = (message, type = "info") => {
    const id = Date.now() + Math.random();
    setToasts((prev) => [...prev, { id, message, type }]);

    window.setTimeout(() => {
      setToasts((prev) => prev.filter((toast) => toast.id !== id));
    }, 3000);
  };

  const value = useMemo(() => ({ showToast }), []);

  return (
    <ToastContext.Provider value={value}>
      {children}
      <div className="pointer-events-none fixed inset-x-3 top-4 z-50 space-y-2 sm:inset-x-auto sm:right-4">
        {toasts.map((toast) => {
          const style = toastStyles[toast.type] || toastStyles.info;

          return (
            <div
              key={toast.id}
              className={`flex w-full items-center gap-3 rounded-xl border bg-white/95 px-4 py-3 text-sm text-slate-700 shadow-xl backdrop-blur sm:min-w-72 sm:w-auto ${style.border}`}
            >
              {style.icon}
              <span className="font-medium break-words">{toast.message}</span>
            </div>
          );
        })}
      </div>
    </ToastContext.Provider>
  );
};

export const useToast = () => {
  const context = useContext(ToastContext);
  if (!context) {
    throw new Error("useToast must be used within ToastProvider");
  }
  return context;
};
