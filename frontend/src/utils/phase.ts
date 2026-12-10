import type { ChallengeContext } from '../types/api';
import type { SelectorPhase } from '../types/phase';

export const toChallengeContext = (phase: SelectorPhase): ChallengeContext => ({
  property: phase.property,
  description: phase.description,
  instructions: phase.instructions,
  solution: phase.solution,
  html: phase.html,
});
