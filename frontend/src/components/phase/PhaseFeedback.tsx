import { messages } from '../../locale/pt-BR';
import { cn } from '../../utils/styles';

export type AnswerResult = 'correct' | 'incorrect' | null;

interface PhaseFeedbackProps {
  result: AnswerResult;
  error: string | null;
}

/** Message below the terminal telling the player whether the answer worked. */
export default function PhaseFeedback({ result, error }: PhaseFeedbackProps) {
  if (!error && !result) return null;

  const isSuccess = !error && result === 'correct';
  const text = error ?? (isSuccess ? messages.phase.correct : messages.phase.incorrect);

  return (
    <section className="mx-5 mb-1">
      <p
        role="status"
        className={cn(
          'text-sm font-semibold border rounded-md px-3 py-2',
          isSuccess ? 'text-green-700 bg-green-100 border-green-400' : 'text-red-700 bg-red-100 border-red-400',
        )}
      >
        {text}
      </p>
    </section>
  );
}
