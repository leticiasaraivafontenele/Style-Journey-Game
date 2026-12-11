import { useMemo } from 'react';
import PhaseBase from '../../components/phase/PhaseBase';
import { messages } from '../../locale/pt-BR';
import { renderHtml } from '../htmlTree';
import { getNextPhasePath } from '../navigation';
import type { ModulePhaseProps } from '../types';
import { potionBoardToTree } from './board';
import type { PotionBoard } from './board';
import PotionScene from './PotionScene';
import { validateSelector } from './validateSelector';

export default function Module1Phase({ phase, completedRecord, gameModule }: ModulePhaseProps<PotionBoard>) {
  const tree = useMemo(() => potionBoardToTree(phase.board), [phase.board]);

  return (
    <PhaseBase
      phase={phase}
      moduleTitle={gameModule.title}
      background={phase.background ?? gameModule.phaseBackground}
      validate={validateSelector(tree, phase.solution)}
      challengeHtml={renderHtml(tree)}
      incorrectMessage={messages.phase.incorrectSelector}
      completedRecord={completedRecord}
      intro={phase.id === gameModule.phases[0]?.id ? gameModule.intro : undefined}
      nextPhasePath={getNextPhasePath(gameModule, phase.id)}
      scene={(state) => <PotionScene board={phase.board} tree={tree} solution={phase.solution} {...state} />}
    />
  );
}
