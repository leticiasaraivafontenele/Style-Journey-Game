import { useState } from 'react';
import { useNavigate } from 'react-router';
import { ROUTES } from '../constants/routes';
import { messages } from '../locale/pt-BR';
import { authService } from '../services/authService';
import { getErrorMessage } from '../utils/errors';
import { useAuth } from './useAuth';
import { useToast } from './useToast';

export const useLogin = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  const { login } = useAuth();
  const { addToast } = useToast();
  const navigate = useNavigate();

  const handleLogin = async () => {
    setError(null);

    if (!email || !password) {
      setError(messages.auth.requiredFields);
      return;
    }

    setIsLoading(true);
    try {
      const { userData } = await authService.login({ email, password });
      const { accessToken, userId, username, avatarId, level, hasSeenIntro } = userData;

      login({ userId, username, avatarId, level, hasSeenIntro }, accessToken);
      addToast('success', messages.auth.login.success);
      navigate(ROUTES.map);
    } catch (err) {
      setError(getErrorMessage(err, messages.errors.login));
    } finally {
      setIsLoading(false);
    }
  };

  return { email, password, error, isLoading, setEmail, setPassword, handleLogin };
};
