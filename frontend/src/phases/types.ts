import type { ReactNode } from 'react';
import type { LevelCompleted } from '../types/api';
import type { TerminalCode } from './terminal';

export type PhaseResult = 'idle' | 'correct' | 'incorrect';

export type Validator = (answer: string) => boolean;

export interface PhaseDefinition<TBoard> {
  id: number;
  title: string;
  concept: string;
  description: ReactNode;
  instructions: ReactNode;
  docUrl: string;
  terminal: TerminalCode;
  solution: string;
  board: TBoard;
  background?: string;
}

export interface SceneProps {
  answer: string;
  result: PhaseResult;
}

export interface ModulePhaseProps<TBoard> {
  phase: PhaseDefinition<TBoard>;
  completedRecord: LevelCompleted | null;
  gameModule: GameModule;
}

export interface ModuleIntro {
  title: string;
  description: string;
}

export interface GameModule {
  id: number;
  title: string;
  image: string;
  phaseBackground: string;
  phases: readonly PhaseDefinition<unknown>[];
  intro?: ModuleIntro;
  renderPhase: (phaseId: number, completedRecord: LevelCompleted | null) => ReactNode;
}
