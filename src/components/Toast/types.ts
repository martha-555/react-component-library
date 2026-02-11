export type ToastVariant = 'success' | 'error' | 'warning' | 'info';

export interface ToastItem {
  id: string;
  message: string;
  variant: ToastVariant;
  duration: number;
  showCloseButton: boolean;
}

export interface ToastContextValue {
  toasts: ToastItem[];
  addToast: (
    toast: Omit<ToastItem, 'id' | 'variant' | 'duration' | 'showCloseButton'> &
      Partial<Pick<ToastItem, 'variant' | 'duration' | 'showCloseButton'>>,
  ) => void;
  removeToast: (id: string) => void;
}
