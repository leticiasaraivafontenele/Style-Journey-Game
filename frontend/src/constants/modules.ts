import { MODULE_1 } from '../phases/module1';
import { MODULE_2 } from '../phases/module2';
import type { GameModule } from '../phases/types';

export { MODULE_1, MODULE_2 };

export const MODULES: GameModule[] = [MODULE_1, MODULE_2];

export const findModule = (moduleId: number): GameModule | undefined => MODULES.find((m) => m.id === moduleId);

export const findModuleByPhase = (phaseId: number): GameModule | undefined =>
  MODULES.find((m) => m.phases.some((phase) => phase.id === phaseId));

export const LAST_PHASE_ID = Math.max(...MODULES.flatMap((m) => m.phases.map((phase) => phase.id)));
