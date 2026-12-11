import { MODULE_1 } from '../phases/module1';
import type { GameModule } from '../phases/types';

export { MODULE_1 };

export const MODULES: GameModule[] = [MODULE_1];

export const findModule = (moduleId: number): GameModule | undefined => MODULES.find((m) => m.id === moduleId);
