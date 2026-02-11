import { useEffect } from 'react';
import { motion } from 'framer-motion';
import type { ToastVariant } from './types';
import CheckCircleIcon from '../../assets/icons/check-circle.svg?react';
import AlertCircleIcon from '../../assets/icons/alert-circle.svg?react';
import AlertTriangleIcon from '../../assets/icons/alert-triangle.svg?react';
import InfoIcon from '../../assets/icons/info.svg?react';
import CloseIcon from '../../assets/icons/close.svg?react';

export interface ToastProps {
  id: string;
  message: string;
  variant?: ToastVariant;
  duration?: number;
  showCloseButton?: boolean;
  onClose: (id: string) => void;
}

const variantStyles: Record<
  ToastVariant,
  { border: string; bg: string; icon: string }
> = {
  success: {
    border: 'border-l-green-500',
    bg: 'bg-green-50',
    icon: 'text-green-500',
  },
  error: {
    border: 'border-l-red-500',
    bg: 'bg-red-50',
    icon: 'text-red-500',
  },
  warning: {
    border: 'border-l-amber-500',
    bg: 'bg-amber-50',
    icon: 'text-amber-500',
  },
  info: {
    border: 'border-l-blue-500',
    bg: 'bg-blue-50',
    icon: 'text-blue-500',
  },
};

const variantIcons: Record<
  ToastVariant,
  React.FC<React.SVGProps<SVGSVGElement>>
> = {
  success: CheckCircleIcon,
  error: AlertCircleIcon,
  warning: AlertTriangleIcon,
  info: InfoIcon,
};

const Toast = ({
  id,
  message,
  variant = 'info',
  duration = 3000,
  showCloseButton = false,
  onClose,
}: ToastProps) => {
  useEffect(() => {
    if (duration <= 0) return;

    const timer = setTimeout(() => onClose(id), duration);
    return () => clearTimeout(timer);
  }, [id, duration, onClose]);

  const styles = variantStyles[variant];
  const Icon = variantIcons[variant];

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 20, scale: 0.95 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, y: 10, scale: 0.95 }}
      transition={{ duration: 0.2, ease: 'easeOut' }}
      className={`
        pointer-events-auto flex w-80 items-start gap-3 rounded-lg border-l-4
        ${styles.border} ${styles.bg} p-4 shadow-lg
      `}
    >
      <span className={`mt-0.5 shrink-0 ${styles.icon}`}>
        <Icon className="h-5 w-5" />
      </span>

      <p className="flex-1 text-sm text-gray-800">{message}</p>

      {showCloseButton && (
        <button
          type="button"
          onClick={() => onClose(id)}
          className="shrink-0 rounded p-0.5 text-gray-400 transition-colors hover:text-gray-600 focus:outline-none focus:ring-2 focus:ring-gray-400/50"
        >
          <CloseIcon className="h-4 w-4" />
        </button>
      )}
    </motion.div>
  );
};

export default Toast;
