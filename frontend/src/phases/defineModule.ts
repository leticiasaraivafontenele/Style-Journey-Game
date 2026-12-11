import { createElement } from 'react';
import type { ComponentType } from 'react';
import type { GameModule, ModulePhaseProps, PhaseDefinition } from './types';

interface ModuleConfig<TBoard> extends Omit<GameModule, 'phases' | 'renderPhase'> {
  phases: PhaseDefinition<TBoard>[];
  PhaseComponent: ComponentType<ModulePhaseProps<TBoard>>;
}

export function defineModule<TBoard>({ phases, PhaseComponent, ...info }: ModuleConfig<TBoard>): GameModule {
  const gameModule: GameModule = {
    ...info,
    phases,
    renderPhase: (phaseId, completedRecord) => {
      const phase = phases.find((p) => p.id === phaseId);
      return phase ? createElement(PhaseComponent, { key: phase.id, phase, completedRecord, gameModule }) : null;
    },
  };
  return gameModule;
}
