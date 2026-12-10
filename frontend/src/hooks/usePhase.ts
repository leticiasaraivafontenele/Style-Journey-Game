import { useCallback } from 'react';
import { messages } from '../locale/pt-BR';
import { levelService } from '../services/levelService';
import { userService } from '../services/userService';
import type { ChallengeContext } from '../types/api';
import { useAuth } from './useAuth';

export interface PhaseEvaluation {
  quality: number | null;
  evaluation: string | null;
}

export const usePhase = () => {
  const { userId, level: currentLevel, updateProfile } = useAuth();

  /** Raises the user's level when they complete a phase beyond their current one. */
  const updateUserLevel = useCallback(
    async (level: number) => {
      if (userId === null || level <= currentLevel) return;
      try {
        const updated = await userService.updateUser(userId, { level });
        updateProfile({ username: updated.username, avatarId: updated.avatarId, level: updated.level });
      } catch (err) {
        console.error(messages.errors.updateUserLevel, err);
      }
    },
    [userId, currentLevel, updateProfile],
  );

  /**
   * Sends the answer to the AI evaluator; the backend persists the result in the same call.
   * Throws on failure, so the phase is not marked as completed and the user can retry.
   */
  const evaluatePhase = useCallback(
    async (level: number, userSolution: string, challenge: ChallengeContext): Promise<PhaseEvaluation> => {
      if (userId === null) throw new Error(messages.errors.unauthenticated);

      const record = await levelService.evaluateLevel({ idUser: userId, level, userSolution, challenge });
      await updateUserLevel(level);

      return { quality: record.quality ?? null, evaluation: record.evaluation ?? null };
    },
    [userId, updateUserLevel],
  );

  return { evaluatePhase };
};
