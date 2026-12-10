import type { ChallengeContext } from '../types/api';
import type { SelectorPhase } from '../types/phase';

/** Builds the context the AI evaluator needs to judge a phase answer. */
export const toChallengeContext = (phase: SelectorPhase): ChallengeContext => ({
  property: phase.property,
  description: phase.description,
  instructions: phase.instructions,
  solution: phase.solution,
  html: phase.html,
});
