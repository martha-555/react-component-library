import { useCallback, useState } from 'react';
import type { ToastContextValue, ToastItem } from '../types';

let toastCounter = 0;

const useToastState = (): ToastContextValue => {
  const [toasts, setToasts] = useState<ToastItem[]>([]);

  const addToast = useCallback(
    (
      toast: Omit<
        ToastItem,
        'id' | 'variant' | 'duration' | 'showCloseButton'
      > &
        Partial<Pick<ToastItem, 'variant' | 'duration' | 'showCloseButton'>>,
    ) => {
      const id = `toast-${++toastCounter}`;
      setToasts((prev) => [
        ...prev,
        {
          id,
          message: toast.message,
          variant: toast.variant ?? 'info',
          duration: toast.duration ?? 3000,
          showCloseButton: toast.showCloseButton ?? false,
        },
      ]);
    },
    [],
  );

  const removeToast = useCallback((id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  return { toasts, addToast, removeToast };
};

export default useToastState;
