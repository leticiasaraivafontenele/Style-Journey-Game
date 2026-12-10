import { useMemo, useState } from 'react';
import { useNavigate } from 'react-router';
import { module1PhaseImage } from '../../assets';
import { MODULE_1 } from '../../constants/modules';
import { ROUTES, phasePath } from '../../constants/routes';
import { module1Phases } from '../../phases/module1';
import type { LevelCompleted } from '../../types/api';
import type { HighlightTone } from '../../types/board';
import type { SelectorPhase } from '../../types/phase';
import { parseBoardFromHtml } from '../../utils/htmlBoardParser';
import { toChallengeContext } from '../../utils/phase';
import { checkSelector, getSelectedElementIndices } from '../../utils/selectorChecker';
import PhaseBoard from './board/PhaseBoard';
import PhaseLayout from './PhaseLayout';
import TerminalSimulator from './TerminalSimulator';

interface Highlight {
  indices: ReadonlySet<number>;
  tone: HighlightTone;
}

interface SelectorPhaseViewProps {
  phase: SelectorPhase;
  completedRecord: LevelCompleted | null;
}

/** A module 1 phase: the player writes a CSS selector and the board highlights what it selects. */
export default function SelectorPhaseView({ phase, completedRecord }: SelectorPhaseViewProps) {
  const navigate = useNavigate();

  const board = useMemo(
    () => parseBoardFromHtml(phase.html, phase.containerSelector, phase.itemTag),
    [phase],
  );
  const solutionIndices = useMemo(
    () => new Set(getSelectedElementIndices(phase.html, phase.solution)),
    [phase],
  );

  const [highlight, setHighlight] = useState<Highlight>({
    indices: solutionIndices,
    tone: completedRecord ? 'green' : 'blue',
  });

  const handleAnswerChange = (answer: string) => {
    if (answer.trim() === '') setHighlight({ indices: solutionIndices, tone: 'blue' });
  };

  const handleAnswerChecked = (answer: string, correct: boolean) => {
    setHighlight(
      correct
        ? { indices: solutionIndices, tone: 'green' }
        : { indices: new Set(getSelectedElementIndices(phase.html, answer)), tone: 'red' },
    );
  };

  const handleNextPhase = () => {
    const nextPhase = module1Phases[module1Phases.findIndex((p) => p.id === phase.id) + 1];
    navigate(nextPhase ? phasePath(MODULE_1.id, nextPhase.id) : ROUTES.map);
  };

  return (
    <PhaseLayout
      phase={phase}
      moduleTitle={MODULE_1.title}
      backgroundImage={module1PhaseImage}
      challenge={toChallengeContext(phase)}
      completedRecord={completedRecord}
      validateAnswer={(answer) => checkSelector(phase.html, phase.solution, answer).correct}
      onAnswerChange={handleAnswerChange}
      onAnswerChecked={handleAnswerChecked}
      onNextPhase={handleNextPhase}
    >
      <PhaseBoard layout={board} highlighted={highlight.indices} tone={highlight.tone} />

      <div className="absolute bottom-6 right-6 w-72">
        <TerminalSimulator title="html" before={phase.html} />
      </div>
    </PhaseLayout>
  );
}
