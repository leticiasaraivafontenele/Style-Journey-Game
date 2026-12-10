import { messages } from '../locale/pt-BR';
import { buildPhaseDom, safeQueryAll } from './phaseHtml';

export interface SelectorCheckResult {
  correct: boolean;
  selectedCount: number;
  expectedCount: number;
  error?: string;
}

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
