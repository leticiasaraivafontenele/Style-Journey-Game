import { useState } from 'react';
import type { ReactNode } from 'react';
import { useNavigate } from 'react-router';
import { TiArrowBackOutline } from 'react-icons/ti';
import { logoImage, paperImage } from '../../assets';
import { getAvatarImage } from '../../constants/avatars';
import { ROUTES } from '../../constants/routes';
import { useAuth } from '../../hooks/useAuth';
import { usePhaseAttempt } from '../../hooks/usePhaseAttempt';
import { format, messages } from '../../locale/pt-BR';
import { reactToText } from '../../phases/reactToText';
import type { ModuleIntro, PhaseDefinition, SceneProps, Validator } from '../../phases/types';
import type { LevelCompleted } from '../../types/api';
import { qualityToRating } from '../../utils/rating';
import { bgImage } from '../../utils/styles';
import ModalEvaluation from '../modal/ModalEvaluation';
import ModalScroll from '../modal/ModalScroll';
import Button from '../ui/Button';
import PhaseFeedback from './PhaseFeedback';
import StarRating from './StarRating';
import TerminalSimulator from './TerminalSimulator';

interface PhaseBaseProps {
  phase: PhaseDefinition<unknown>;
  moduleTitle: string;
  background: string;
  validate: Validator;
  completedRecord: LevelCompleted | null;
  nextPhasePath: string;
  terminalTitle?: string;
  challengeHtml?: string;
  incorrectMessage?: string | ((answer: string) => string);
  intro?: ModuleIntro;
  scene: (props: SceneProps) => ReactNode;
}

export default function PhaseBase({
  phase,
  moduleTitle,
  background,
  validate,
  completedRecord,
  nextPhasePath,
  terminalTitle = 'css',
  challengeHtml,
  incorrectMessage,
  intro,
  scene,
}: PhaseBaseProps) {
  const navigate = useNavigate();
  const { avatarId } = useAuth();
  const [showIntro, setShowIntro] = useState(intro !== undefined && completedRecord === null);

  const attempt = usePhaseAttempt({
    phaseId: phase.id,
    validate,
    completedRecord,
    getChallenge: () => ({
      property: phase.concept,
      description: reactToText(phase.description),
      instructions: reactToText(phase.instructions),
      solution: phase.solution,
      html: challengeHtml,
    }),
  });

  const isCorrect = attempt.result === 'correct';
  const incorrectText =
    typeof incorrectMessage === 'function' ? incorrectMessage(attempt.answer) : incorrectMessage;

  return (
    <div className="relative min-h-screen w-full flex overflow-hidden" style={bgImage(background)}>
      <div
        className="absolute top-0 -left-8 h-full w-[45%] bg-no-repeat bg-center"
        style={{ backgroundImage: `url(${paperImage})`, backgroundSize: '105% 107%' }}
      />

      <div className="relative w-[65%] h-full flex flex-col justify-between min-h-screen">
        <div className="flex flex-col">
          <header className="flex w-full h-15 px-5 justify-between items-center">
            <h1 className="text-sm font-start font-bold text-amber-900">{moduleTitle}</h1>
            {isCorrect && (
              <button
                type="button"
                title={messages.phase.viewEvaluation}
                onClick={attempt.openEvaluation}
                className="shadow-lg bg-amber-900 rounded-sm px-2 py-1 cursor-pointer"
              >
                <StarRating rating={qualityToRating(attempt.quality)} />
              </button>
            )}
            <span className="text-base bg-sky-800 font-semibold rounded-sm px-2 text-white uppercase tracking-widest">
              {format(messages.phase.label, { id: phase.id })}
            </span>
          </header>

          <section className="flex flex-col gap-2 my-5 mr-10 ml-7">
            <div className="flex">
              <div className="overflow-hidden shrink-0">
                <img src={getAvatarImage(avatarId)} alt={messages.common.avatarAlt} className="h-25" />
              </div>
              <div>
                <h2 className="text-lg font-semibold">{phase.title}</h2>
                <div className="w-fit text-sm font-bold bg-lime-700 text-white rounded-xs uppercase py-1 px-2">
                  {phase.concept}
                </div>
              </div>
            </div>

            <div className="flex flex-col gap-2 text-sm">
              <div className="flex flex-col gap-1">
                {phase.description}
                <p className='mt-2 text-xs'>
                  {messages.phase.docHelp}{' '}
                  <a
                    href={phase.docUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-block bg-yellow-600 hover:bg-yellow-700 text-white text-xs font-bold rounded-sm px-2 py-0.5 transition-colors duration-200"
                  >
                    {messages.phase.docButton}
                  </a>
                </p>
              </div>
              <div>
                <span className="font-semibold">{messages.phase.objective}</span> {phase.instructions}
              </div>
            </div>
          </section>

          <section className="p-5">
            <TerminalSimulator
              title={terminalTitle}
              code={phase.terminal}
              value={attempt.answer}
              onChange={attempt.changeAnswer}
            />
          </section>

          <PhaseFeedback result={attempt.result} error={attempt.evaluationError} incorrectMessage={incorrectText} />

          <section className="flex self-end gap-2 mr-5">
            {isCorrect ? (
              <Button variant="success" size="lg" className="text-xs" onClick={() => navigate(nextPhasePath)}>
                {messages.phase.next}
              </Button>
            ) : (
              <Button size="lg" className="text-xs" onClick={attempt.submit} disabled={!attempt.canSubmit}>
                {attempt.isEvaluating ? messages.phase.evaluating : messages.phase.evaluate}
              </Button>
            )}
          </section>
        </div>

        <footer className="flex justify-between gap-2 mr-7 ml-3">
          <img src={logoImage} alt={messages.common.logoAlt} className="h-17" />
          <button
            type="button"
            title={messages.phase.backToMap}
            aria-label={messages.phase.backToMap}
            onClick={() => navigate(ROUTES.map)}
            className="text-amber-900 text-4xl cursor-pointer hover:text-amber-700 transition-colors duration-200"
          >
            <TiArrowBackOutline />
          </button>
        </footer>
      </div>

      <div className="relative w-full flex flex-col h-full min-h-screen">
        {scene({ answer: attempt.answer, result: attempt.result })}
      </div>

      <ModalEvaluation
        open={attempt.showEvaluation}
        quality={attempt.quality}
        evaluation={attempt.evaluation}
        onClose={attempt.closeEvaluation}
      />

      {intro && (
        <ModalScroll
          open={showIntro}
          title={intro.title}
          description={intro.description}
          onClose={() => setShowIntro(false)}
        />
      )}
    </div>
  );
}
