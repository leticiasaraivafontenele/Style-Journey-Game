import { sameKeys, selectKeys } from '../htmlTree';
import type { HtmlNode } from '../htmlTree';
import type { Validator } from '../types';

export const validateSelector =
  (tree: HtmlNode, solution: string): Validator =>
  (answer) =>
    sameKeys(selectKeys(tree, answer), selectKeys(tree, solution));
