import { useState } from 'react';
import { messages } from '../locale/pt-BR';
import type { PhaseResult, Validator } from '../phases/types';
import type { ChallengeContext, LevelCompleted } from '../types/api';
import { getErrorMessage } from '../utils/errors';
import { usePhase } from './usePhase';

interface PhaseAttemptOptions {
  phaseId: number;
  validate: Validator;
  getChallenge: () => ChallengeContext;
  completedRecord: LevelCompleted | null;
}

const safeValidate = (validate: Validator, answer: string): boolean => {
  try {
    return validate(answer);
  } catch {
    return false;
  }
};

export const usePhaseAttempt = ({ phaseId, validate, getChallenge, completedRecord }: PhaseAttemptOptions) => {
  const { evaluatePhase } = usePhase();

  const [answer, setAnswer] = useState(completedRecord?.userSolution ?? '');
  const [result, setResult] = useState<PhaseResult>(completedRecord ? 'correct' : 'idle');
  const [quality, setQuality] = useState(completedRecord?.quality ?? null);
  const [evaluation, setEvaluation] = useState(completedRecord?.evaluation ?? null);
  const [evaluationError, setEvaluationError] = useState<string | null>(null);
  const [isEvaluating, setIsEvaluating] = useState(false);
  const [showEvaluation, setShowEvaluation] = useState(false);

  const canSubmit = answer.trim() !== '' && !isEvaluating;

  const changeAnswer = (value: string) => {
    setAnswer(value);
    setResult('idle');
    setEvaluationError(null);
  };

  const submit = async () => {
    if (!canSubmit) return;

    setEvaluationError(null);
    if (!safeValidate(validate, answer)) {
      setResult('incorrect');
      return;
    }

    setIsEvaluating(true);
    try {
      const evaluated = await evaluatePhase(phaseId, answer, getChallenge());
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

  return {
    answer,
    result,
    quality,
    evaluation,
    evaluationError,
    isEvaluating,
    canSubmit,
    showEvaluation,
    changeAnswer,
    submit,
    openEvaluation: () => setShowEvaluation(true),
    closeEvaluation: () => setShowEvaluation(false),
  };
};
