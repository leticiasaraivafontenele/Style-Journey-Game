import { sameKeys, selectKeys } from '../htmlTree';
import type { HtmlNode } from '../htmlTree';
import type { Validator } from '../types';

const TRAILING_HOVER = /:hover\s*$/i;

export interface ParsedSelector {
  base: string;
  hover: boolean;
}

export const parseHover = (selector: string): ParsedSelector => {
  const trimmed = selector.trim();
  const hover = TRAILING_HOVER.test(trimmed);
  const base = trimmed.replace(TRAILING_HOVER, '').trim();
  return { base: hover && (base === '' || /[>+~,]$/.test(base)) ? `${base}*` : base, hover };
};

export const validateSelector = (tree: HtmlNode, solution: string): Validator => {
  const expected = parseHover(solution);
  return (answer) => {
    const given = parseHover(answer);
    return given.hover === expected.hover && sameKeys(selectKeys(tree, given.base), selectKeys(tree, expected.base));
  };
};
