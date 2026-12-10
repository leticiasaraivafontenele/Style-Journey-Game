import { messages } from '../locale/pt-BR';
import { buildPhaseDom, safeQueryAll } from './phaseHtml';

export interface SelectorCheckResult {
  /** Whether the user's selector selects exactly the same elements as the solution */
  correct: boolean;
  /** Number of elements selected by the user's selector */
  selectedCount: number;
  /** Number of elements selected by the solution selector */
  expectedCount: number;
  /** Set when the user's selector has invalid syntax */
  error?: string;
}

/**
 * Checks whether a user-provided CSS selector selects the exact same elements
 * as the solution selector, evaluated against the phase's HTML structure.
 *
 * Any selector that targets the same elements is accepted as correct,
 * regardless of whether it matches the solution string exactly.
 */
export function checkSelector(
  phaseHtml: string,
  solutionSelector: string,
  userSelector: string,
): SelectorCheckResult {
  const root = buildPhaseDom(phaseHtml);

  const solutionElements = safeQueryAll(root, solutionSelector);
  if (!solutionElements) {
    return { correct: false, selectedCount: 0, expectedCount: 0 };
  }

  const expectedCount = solutionElements.length;

  if (!userSelector.trim()) {
    return { correct: false, selectedCount: 0, expectedCount };
  }

  const userElements = safeQueryAll(root, userSelector);
  if (!userElements) {
    return { correct: false, selectedCount: 0, expectedCount, error: messages.errors.invalidSelector };
  }

  const correct =
    userElements.length === expectedCount && solutionElements.every((el) => userElements.includes(el));

  return { correct, selectedCount: userElements.length, expectedCount };
}

/**
 * Returns the indices (0-based, in querySelectorAll('*') order) of the elements
 * selected by `selector` against the phase HTML. These match the `htmlIndex`
 * values produced by `parseBoardFromHtml`, so the result can be used directly
 * for visual highlighting.
 *
 * Returns an empty array when the selector is invalid or empty.
 */
export function getSelectedElementIndices(phaseHtml: string, selector: string): number[] {
  if (!selector.trim()) return [];

  const root = buildPhaseDom(phaseHtml);
  const selected = safeQueryAll(root, selector);
  if (!selected) return [];

  return Array.from(root.querySelectorAll('*')).reduce<number[]>((indices, el, index) => {
    if (selected.includes(el)) indices.push(index);
    return indices;
  }, []);
}
