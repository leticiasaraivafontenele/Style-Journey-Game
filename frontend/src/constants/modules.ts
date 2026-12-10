import { mapModule1Image } from '../assets';
import { messages } from '../locale/pt-BR';
import { module1Phases } from '../phases/module1';
import type { GameModule } from '../types/phase';

export const MODULE_1: GameModule = {
  id: 1,
  title: messages.map.modules.selectors,
  image: mapModule1Image,
  phases: module1Phases,
};

/** Modules shown on the map, in order. Module 2 is not playable yet. */
export const MODULES: GameModule[] = [MODULE_1];
