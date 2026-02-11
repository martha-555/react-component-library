import type { ReactNode } from 'react';
import { useContext } from 'react';
import { AnimatePresence } from 'framer-motion';
import Toast from './Toast';
import { ToastContext } from './ToastContext';
import useToastState from './hooks/useToastState';

interface ToastProviderProps {
  children: ReactNode;
}

const ToastProvider = ({ children }: ToastProviderProps) => {
  const toastState = useToastState();

  return (
    <ToastContext.Provider value={toastState}>
      {children}
      <ToastContainer />
    </ToastContext.Provider>
  );
};

function ToastContainer() {
  const context = useContext(ToastContext);

  if (!context) return null;

  const { toasts, removeToast } = context;

  return (
    <div className="pointer-events-none fixed inset-0 z-50 flex flex-col items-end justify-end gap-3 p-6">
      <AnimatePresence mode="popLayout">
        {toasts.map((toast) => (
          <Toast
            key={toast.id}
            id={toast.id}
            message={toast.message}
            variant={toast.variant}
            duration={toast.duration}
            showCloseButton={toast.showCloseButton}
            onClose={removeToast}
          />
        ))}
      </AnimatePresence>
    </div>
  );
}

export default ToastProvider;
