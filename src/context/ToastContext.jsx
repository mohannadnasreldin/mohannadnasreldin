import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import PropTypes from "prop-types";
import { CheckCircleIcon } from "@heroicons/react/24/outline";

const ToastContext = createContext({ show: () => {} });

export const useToast = () => useContext(ToastContext);

/**
 * Minimal toast stack used for clipboard and download confirmations.
 * Announced through aria-live so screen readers hear the result too.
 */
export const ToastProvider = ({ children }) => {
  const [toasts, setToasts] = useState([]);
  const timers = useRef(new Map());

  useEffect(() => {
    const pending = timers.current;
    return () => {
      pending.forEach((timer) => window.clearTimeout(timer));
      pending.clear();
    };
  }, []);

  const show = useCallback((message) => {
    const id = `${Date.now()}-${Math.random().toString(16).slice(2)}`;
    setToasts((previous) => [...previous.slice(-2), { id, message }]);
    const timer = window.setTimeout(() => {
      setToasts((previous) => previous.filter((toast) => toast.id !== id));
      timers.current.delete(id);
    }, 2800);
    timers.current.set(id, timer);
  }, []);

  const value = useMemo(() => ({ show }), [show]);

  return (
    <ToastContext.Provider value={value}>
      {children}
      <div
        className="pointer-events-none fixed inset-x-0 bottom-24 z-[90] flex flex-col items-center gap-2 px-4"
        aria-live="polite"
        aria-atomic="true"
      >
        {toasts.map((toast) => (
          <p
            key={toast.id}
            className="toast-item pointer-events-auto inline-flex items-center gap-2 rounded-full border border-ink/10 bg-surface-raised px-4 py-2 text-sm font-medium text-ink shadow-glass"
          >
            <CheckCircleIcon className="h-4 w-4 text-accent" aria-hidden="true" />
            {toast.message}
          </p>
        ))}
      </div>
    </ToastContext.Provider>
  );
};

ToastProvider.propTypes = {
  children: PropTypes.node.isRequired,
};
