import { useEffect, useState } from 'react';
import { messages } from '../locale/pt-BR';
import { levelService } from '../services/levelService';
import type { LevelCompleted } from '../types/api';
import { getErrorMessage } from '../utils/errors';
import { useAuth } from './useAuth';

/** Loads every level the logged-in user has completed. */
export const useCompletedLevels = () => {
  const { userId } = useAuth();
  const [levels, setLevels] = useState<LevelCompleted[]>([]);
  const [error, setError] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(userId !== null);

  useEffect(() => {
    if (userId === null) return;

    let active = true;
    levelService
      .getLevelsByUser(userId)
      .then((data) => {
        if (active) setLevels(data);
      })
      .catch((err) => {
        if (active) setError(getErrorMessage(err, messages.errors.fetchLevels));
      })
      .finally(() => {
        if (active) setIsLoading(false);
      });

    return () => {
      active = false;
    };
  }, [userId]);

  return { levels, error, isLoading };
};
