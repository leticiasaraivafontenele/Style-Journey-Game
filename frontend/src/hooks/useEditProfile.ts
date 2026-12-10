import { useEffect, useState } from 'react';
import { messages } from '../locale/pt-BR';
import { userService } from '../services/userService';
import type { UpdateUserPayload } from '../types/api';
import { getErrorMessage } from '../utils/errors';
import { useAuth } from './useAuth';
import { useToast } from './useToast';

export interface EditProfileFormValues {
  username: string;
  email: string;
  password: string;
  avatarId: number;
}

export const useEditProfile = () => {
  const { userId, avatarId: currentAvatarId, updateProfile } = useAuth();
  const { addToast } = useToast();

  const [values, setValues] = useState<EditProfileFormValues>({
    username: '',
    email: '',
    password: '',
    avatarId: currentAvatarId,
  });
  const [error, setError] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [isFetching, setIsFetching] = useState(userId !== null);

  useEffect(() => {
    if (userId === null) return;

    let active = true;
    userService
      .getUser(userId)
      .then((user) => {
        if (active) setValues((prev) => ({ ...prev, username: user.username, email: user.email, avatarId: user.avatarId }));
      })
      .catch(() => {
        if (active) setError(messages.errors.fetchUser);
      })
      .finally(() => {
        if (active) setIsFetching(false);
      });

    return () => {
      active = false;
    };
  }, [userId]);

  const setField = <K extends keyof EditProfileFormValues>(field: K, value: EditProfileFormValues[K]) => {
    setValues((prev) => ({ ...prev, [field]: value }));
  };

  /** Returns true when the profile was saved. */
  const handleUpdate = async (): Promise<boolean> => {
    if (userId === null) return false;
    setError(null);

    const { username, email, password, avatarId } = values;
    if (!username) {
      setError(messages.profile.usernameRequired);
      return false;
    }

    const payload: UpdateUserPayload = { username, avatarId };
    if (email) payload.email = email;
    if (password) payload.password = password;

    setIsLoading(true);
    try {
      const updated = await userService.updateUser(userId, payload);
      updateProfile({ username: updated.username, avatarId: updated.avatarId, level: updated.level });
      addToast('success', messages.profile.updated);
      return true;
    } catch (err) {
      setError(getErrorMessage(err, messages.errors.updateUser));
      return false;
    } finally {
      setIsLoading(false);
    }
  };

  return { values, error, isLoading, isFetching, setField, handleUpdate };
};
