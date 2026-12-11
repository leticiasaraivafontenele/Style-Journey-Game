import { useEffect, useState } from 'react';
import { levelService } from '../services/levelService';
import type { LevelCompleted } from '../types/api';
import { useAuth } from './useAuth';

interface PhaseProgress {
  isLoading: boolean;
  record: LevelCompleted | null;
}

export const usePhaseProgress = (phaseId: number): PhaseProgress => {
  const { userId } = useAuth();
  const [progress, setProgress] = useState<PhaseProgress>({ isLoading: true, record: null });

  useEffect(() => {
    let active = true;
    const request = userId === null ? Promise.resolve(null) : levelService.getLevelByUserAndLevel(userId, phaseId);

    request
      .catch(() => null)
      .then((record) => {
        if (active) setProgress({ isLoading: false, record });
      });

    return () => {
      active = false;
    };
  }, [userId, phaseId]);

  return progress;
};
