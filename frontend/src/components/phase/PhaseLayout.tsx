import { useState } from 'react';
import type { ReactNode } from 'react';
import { useNavigate } from 'react-router';
import { TiArrowBackOutline } from 'react-icons/ti';
import { logoImage, paperImage } from '../../assets';
import { getAvatarImage } from '../../constants/avatars';
import { ROUTES } from '../../constants/routes';
import { useAuth } from '../../hooks/useAuth';
import { usePhase } from '../../hooks/usePhase';
import { format, messages } from '../../locale/pt-BR';
import type { ChallengeContext, LevelCompleted } from '../../types/api';
import type { Phase } from '../../types/phase';
import { getErrorMessage } from '../../utils/errors';
import { qualityToRating } from '../../utils/rating';
import { bgImage } from '../../utils/styles';
import ModalEvaluation from '../modal/ModalEvaluation';
import Button from '../ui/Button';
import FormattedText from '../ui/FormattedText';
import PhaseFeedback from './PhaseFeedback';
import type { AnswerResult } from './PhaseFeedback';
import StarRating from './StarRating';
import TerminalSimulator from './TerminalSimulator';

interface PhaseLayoutProps {
  phase: Phase;
  moduleTitle: string;
  backgroundImage: string;
  challenge: ChallengeContext;
  /** The user's previous result for this phase, if it was already completed. */
  completedRecord: LevelCompleted | null;
  /** Checks the answer locally before it is sent to the AI evaluator. */
  validateAnswer: (answer: string) => boolean;
  onAnswerChange?: (answer: string) => void;
  onAnswerChecked?: (answer: string, correct: boolean) => void;
  onNextPhase: () => void;
  /** The phase board, rendered on the right side. */
  children?: ReactNode;
}

export default function PhaseLayout({
  phase,
  moduleTitle,
  backgroundImage,
  challenge,
  completedRecord,
  validateAnswer,
  onAnswerChange,
  onAnswerChecked,
  onNextPhase,
  children,
}: PhaseLayoutProps) {
  const navigate = useNavigate();
  const { avatarId } = useAuth();
  const { evaluatePhase } = usePhase();

  const [answer, setAnswer] = useState(completedRecord?.userSolution ?? '');
  const [result, setResult] = useState<AnswerResult>(completedRecord ? 'correct' : null);
  const [quality, setQuality] = useState(completedRecord?.quality ?? null);
  const [evaluation, setEvaluation] = useState(completedRecord?.evaluation ?? null);
  const [evaluationError, setEvaluationError] = useState<string | null>(null);
  const [isEvaluating, setIsEvaluating] = useState(false);
  const [showEvaluation, setShowEvaluation] = useState(false);

  const isCorrect = result === 'correct';
  const canSubmit = answer.trim() !== '' && !isEvaluating;

  const handleAnswerChange = (value: string) => {
    setAnswer(value);
    setResult(null);
    setEvaluationError(null);
    onAnswerChange?.(value);
  };

  const handleEvaluate = async () => {
    if (!canSubmit) return;

    setEvaluationError(null);
    const correct = validateAnswer(answer);
    onAnswerChecked?.(answer, correct);

    if (!correct) {
      setResult('incorrect');
      return;
    }

    setResult(null);
    setIsEvaluating(true);
    try {
      const evaluated = await evaluatePhase(phase.id, answer, challenge);
      setQuality(evaluated.quality);
      setEvaluation(evaluated.evaluation);
      setResult('correct');
      setShowEvaluation(true);
    } catch (err) {
      setEvaluationError(getErrorMessage(err, messages.errors.evaluateLevel));
    } finally {
      setIsEvaluating(false);
    }
  };

  return (
    <div className="relative min-h-screen w-full flex overflow-hidden" style={bgImage(backgroundImage)}>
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
                onClick={() => setShowEvaluation(true)}
                className="shadow-lg bg-amber-900 rounded-sm px-2 py-1 cursor-pointer"
              >
                <StarRating rating={qualityToRating(quality)} />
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
                <p className="text-lg font-semibold">
                  <FormattedText text={phase.name} />
                </p>
                <div className="w-fit text-sm font-bold bg-lime-700 text-white rounded-xs uppercase py-1 px-2">
                  <FormattedText text={phase.property} />
                </div>
              </div>
            </div>

            <div className="flex flex-col gap-2">
              <p className="text-sm">
                <FormattedText text={phase.description} />
              </p>
              <p className="text-sm">
                <span className="font-semibold">{messages.phase.objective}</span>{' '}
                <FormattedText text={phase.instructions} />
              </p>
            </div>
          </section>

          <section className="p-5">
            <TerminalSimulator
              title="css"
              before={phase.before}
              after={phase.after}
              value={answer}
              onChange={handleAnswerChange}
            />
          </section>

          <PhaseFeedback result={result} error={evaluationError} />

          <section className="flex self-end gap-2 mr-5">
            {isCorrect ? (
              <Button variant="success" size="lg" className="text-xs" onClick={onNextPhase}>
                {messages.phase.next}
              </Button>
            ) : (
              <Button size="lg" className="text-xs" onClick={handleEvaluate} disabled={!canSubmit}>
                {isEvaluating ? messages.phase.evaluating : messages.phase.evaluate}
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

      <div className="relative w-full flex flex-col h-full min-h-screen">{children}</div>

      <ModalEvaluation
        open={showEvaluation}
        quality={quality}
        evaluation={evaluation}
        onClose={() => setShowEvaluation(false)}
      />
    </div>
  );
}
