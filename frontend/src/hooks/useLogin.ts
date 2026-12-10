import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { authService } from '../services/authService';
import { flashMessenger } from '../utils/flashMessenger';
import { loginStrings } from '../strings/pt-br/login';
import { useAuth } from '../contexts/AuthContext';

interface UseLoginReturn {
  email: string;
  password: string;
  error: string | null;
  isLoading: boolean;
  setEmail: (value: string) => void;
  setPassword: (value: string) => void;
  handleLogin: () => Promise<void>;
}

export const useLogin = (): UseLoginReturn => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  const { login } = useAuth();
  const navigate = useNavigate();

  const handleLogin = async () => {
    setError(null);

    if (!email || !password) {
      setError(loginStrings.errorMessage);
      return;
    }

    setIsLoading(true);

    try {
      const response = await authService.login({ email, password });

      login(
        response.userData.accessToken,
        response.userData.username,
        response.userData.userId,
        response.userData.avatarId,
        response.userData.level,
      );

      flashMessenger('success', loginStrings.loginSuccessMessage);

      setEmail('');
      setPassword('');

      navigate('/map');
    } catch (err) {
      setError(err instanceof Error ? err.message : loginStrings.errorUndefinedMessage);
    } finally {
      setIsLoading(false);
    }
  };

  return {
    email,
    password,
    error,
    isLoading,
    setEmail,
    setPassword,
    handleLogin,
  };
};
