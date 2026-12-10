import { useState } from 'react';
import { useNavigate } from 'react-router';
import { ROUTES } from '../constants/routes';
import { messages } from '../locale/pt-BR';
import { userService } from '../services/userService';
import { getErrorMessage } from '../utils/errors';
import { useAuth } from './useAuth';
import { useToast } from './useToast';

/** Logout and account deletion, shared by the map settings menu. */
export const useAccountActions = () => {
  const { userId, logout } = useAuth();
  const { addToast } = useToast();
  const navigate = useNavigate();
  const [isProcessing, setIsProcessing] = useState(false);

  const handleLogout = async () => {
    setIsProcessing(true);
    await logout();
    navigate(ROUTES.home);
  };

  /** Returns true when the account was deleted. */
  const handleDeleteAccount = async (): Promise<boolean> => {
    if (userId === null) return false;
    setIsProcessing(true);
    try {
      await userService.deleteUser(userId);
      await logout();
      navigate(ROUTES.home);
      return true;
    } catch (err) {
      addToast('destructive', getErrorMessage(err, messages.errors.deleteUser));
      setIsProcessing(false);
      return false;
    }
  };

  return { isProcessing, handleLogout, handleDeleteAccount };
};
