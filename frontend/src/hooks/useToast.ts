import { useContext } from 'react';
import { ToastContext } from '../contexts/ToastContext';
import { format, messages } from '../locale/pt-BR';

export const useToast = () => {
  const context = useContext(ToastContext);
  if (!context) {
    throw new Error(format(messages.errors.providerMissing, { hook: 'useToast', provider: 'ToastProvider' }));
  }
  return context;
};
