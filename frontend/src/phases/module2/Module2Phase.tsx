import { useMemo } from 'react';
import PhaseBase from '../../components/phase/PhaseBase';
import { getNextPhasePath } from '../navigation';
import type { ModulePhaseProps } from '../types';
import type { TextBoard } from './board';
import ParchmentScene from './ParchmentScene';
import { explainStyleError, validateStyle } from './validateStyle';

export default function Module2Phase({ phase, completedRecord, gameModule }: ModulePhaseProps<TextBoard>) {
  const validate = useMemo(
    () => validateStyle(phase.board.baseStyle, phase.solution),
    [phase.board.baseStyle, phase.solution],
  );

  return (
    <PhaseBase
      phase={phase}
      moduleTitle={gameModule.title}
      background={phase.background ?? gameModule.phaseBackground}
      validate={validate}
      incorrectMessage={(answer) => explainStyleError(phase.solution, answer)}
      completedRecord={completedRecord}
      intro={phase.id === gameModule.phases[0]?.id ? gameModule.intro : undefined}
      nextPhasePath={getNextPhasePath(gameModule, phase.id)}
      scene={({ answer }) => <ParchmentScene baseStyle={phase.board.baseStyle} answer={answer} />}
    />
  );
}
