import { useState } from 'react';
import { DEFAULT_AVATAR_ID } from '../constants/avatars';
import { messages } from '../locale/pt-BR';
import { authService } from '../services/authService';
import { getErrorMessage } from '../utils/errors';
import { useToast } from './useToast';

export interface RegisterFormValues {
  username: string;
  email: string;
  password: string;
  confirmPassword: string;
  avatarId: number;
}

const INITIAL_VALUES: RegisterFormValues = {
  username: '',
  email: '',
  password: '',
  confirmPassword: '',
  avatarId: DEFAULT_AVATAR_ID,
};

export const useRegister = () => {
  const [values, setValues] = useState<RegisterFormValues>(INITIAL_VALUES);
  const [error, setError] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const { addToast } = useToast();

  const setField = <K extends keyof RegisterFormValues>(field: K, value: RegisterFormValues[K]) => {
    setValues((prev) => ({ ...prev, [field]: value }));
  };

  const resetForm = () => {
    setValues(INITIAL_VALUES);
    setError(null);
  };

  const validate = (): string | null => {
    const { username, email, password, confirmPassword } = values;
    if (!username || !email || !password || !confirmPassword) return messages.auth.requiredFields;
    if (password !== confirmPassword) return messages.auth.register.passwordMismatch;
    return null;
  };

  /** Returns true when the account was created. */
  const handleRegister = async (): Promise<boolean> => {
    const validationError = validate();
    setError(validationError);
    if (validationError) return false;

    setIsLoading(true);
    try {
      const { username, email, password, avatarId } = values;
      await authService.register({ username, email, password, avatarId });
      addToast('success', messages.auth.register.success);
      resetForm();
      return true;
    } catch (err) {
      setError(getErrorMessage(err, messages.errors.register));
      return false;
    } finally {
      setIsLoading(false);
    }
  };

  return { values, error, isLoading, setField, resetForm, handleRegister };
};
