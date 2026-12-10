import type { ReactElement } from 'react';
import { HiCheck, HiExclamation, HiX } from 'react-icons/hi';
import type { ToastType } from '../contexts/ToastContext';
import { useToast } from '../hooks/useToast';
import { messages } from '../locale/pt-BR';
import { cn } from '../utils/styles';

interface ToastStyle {
  bg: string;
  border: string;
  text: string;
  icon: ReactElement;
}

const TOAST_STYLES: Record<ToastType, ToastStyle> = {
  success: {
    bg: 'bg-green-100 dark:bg-green-800',
    border: 'border-green-500 dark:border-green-600',
    text: 'text-green-500 dark:text-green-200',
    icon: <HiCheck className="h-5 w-5" />,
  },
  destructive: {
    bg: 'bg-red-100 dark:bg-red-800',
    border: 'border-red-500 dark:border-red-600',
    text: 'text-red-500 dark:text-red-200',
    icon: <HiExclamation className="h-5 w-5" />,
  },
  default: {
    bg: 'bg-gray-100 dark:bg-gray-700',
    border: 'border-gray-400 dark:border-gray-600',
    text: 'text-gray-500 dark:text-gray-200',
    icon: <HiExclamation className="h-5 w-5" />,
  },
};

export default function ToastContainer() {
  const { toasts, removeToast } = useToast();

  return (
    <div className="fixed top-4 left-4 z-50 space-y-4">
      {toasts.map((toast) => {
        const style = TOAST_STYLES[toast.type];

        return (
          <div
            key={toast.id}
            role="alert"
            className={cn('flex items-center w-full max-w-xs p-4 rounded-lg shadow border-l-4', style.bg, style.border)}
          >
            <div className={cn('inline-flex items-center justify-center shrink-0 w-8 h-8 rounded-lg', style.text)}>
              {style.icon}
            </div>
            <div className="ml-3 text-sm font-normal text-gray-900 dark:text-white">{toast.message}</div>
            <button
              type="button"
              onClick={() => removeToast(toast.id)}
              aria-label={messages.common.close}
              className={cn(
                'ml-auto -mx-1.5 -my-1.5 rounded-lg focus:ring-2 focus:ring-gray-300 p-1.5 inline-flex items-center justify-center h-8 w-8 hover:bg-gray-200 dark:hover:bg-gray-600',
                style.text,
              )}
            >
              <HiX className="w-5 h-5" />
            </button>
          </div>
        );
      })}
    </div>
  );
}
