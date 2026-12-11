import { ROUTES, phasePath } from '../constants/routes';
import type { GameModule } from './types';

export const getNextPhasePath = (gameModule: GameModule, phaseId: number): string => {
  const { phases } = gameModule;
  const next = phases[phases.findIndex((p) => p.id === phaseId) + 1];
  return next ? phasePath(gameModule.id, next.id) : ROUTES.map;
};
