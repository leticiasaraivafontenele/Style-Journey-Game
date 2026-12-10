const NEWLINE_TOKEN = /\/n/g;
const TAB_TOKEN = /\/tab/g;
const DISPLAY_TAB = '    ';

/** Decodes phase HTML tokens into real characters: /n → newline, /tab → indentation. */
export const decodePhaseHtml = (raw: string): string =>
  raw.replace(NEWLINE_TOKEN, '\n').replace(TAB_TOKEN, DISPLAY_TAB);

/** Builds a detached DOM tree from the phase HTML so selectors can be evaluated against it. */
export const buildPhaseDom = (phaseHtml: string): HTMLDivElement => {
  const root = document.createElement('div');
  root.innerHTML = decodePhaseHtml(phaseHtml);
  return root;
};

/** Runs querySelectorAll, returning null when the selector has invalid syntax. */
export const safeQueryAll = (root: ParentNode, selector: string): Element[] | null => {
  try {
    return Array.from(root.querySelectorAll(selector));
  } catch {
    return null;
  }
};
