import { messages } from '../../locale/pt-BR';
import type { PhaseResult } from '../../phases/types';
import { cn } from '../../utils/styles';

interface PhaseFeedbackProps {
  result: PhaseResult;
  error: string | null;
  incorrectMessage?: string;
}

export default function PhaseFeedback({ result, error, incorrectMessage = messages.phase.incorrect }: PhaseFeedbackProps) {
  if (!error && result === 'idle') return null;

  const isSuccess = !error && result === 'correct';
  const text = error ?? (isSuccess ? messages.phase.correct : incorrectMessage);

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
