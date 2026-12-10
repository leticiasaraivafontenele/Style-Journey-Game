const NEWLINE_TOKEN = /\/n/g;
const TAB_TOKEN = /\/tab/g;
const DISPLAY_TAB = '    ';

export const decodePhaseHtml = (raw: string): string =>
  raw.replace(NEWLINE_TOKEN, '\n').replace(TAB_TOKEN, DISPLAY_TAB);

export const buildPhaseDom = (phaseHtml: string): HTMLDivElement => {
  const root = document.createElement('div');
  root.innerHTML = decodePhaseHtml(phaseHtml);
  return root;
};

export const safeQueryAll = (root: ParentNode, selector: string): Element[] | null => {
  try {
    return Array.from(root.querySelectorAll(selector));
  } catch {
    return null;
  }
};
