import { useContext } from 'react';
import { AuthContext } from '../contexts/AuthContext';
import { format, messages } from '../locale/pt-BR';

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error(format(messages.errors.providerMissing, { hook: 'useAuth', provider: 'AuthProvider' }));
  }
  return context;
};
