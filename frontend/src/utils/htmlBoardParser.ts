import type { BoardLayout, ItemCode } from '../types/board';
import { buildPhaseDom } from './phaseHtml';

function classesToItemCode(classList: DOMTokenList): ItemCode {
  const isBlue = classList.contains('azul');
  const isGreen = classList.contains('verde');
  const hasTag = classList.contains('etiqueta');

  if (isBlue && hasTag) return 'bi';
  if (isGreen && hasTag) return 'gi';
  if (hasTag) return 'ri';
  if (isBlue) return 'b';
  if (isGreen) return 'g';
  return 'r';
}

/**
 * Parses the phase HTML into a structured board layout.
 *
 * @param phaseHtml - Raw HTML string from the phase definition (with /n, /tab tokens).
 * @param containerSelector - CSS selector for the container/shelf elements (e.g. 'prateleira, mesa').
 * @param itemTag - Tag name of the individual board items inside each container (e.g. 'poção').
 *
 * Every element in the result carries its `htmlIndex` — its position in the flat
 * list produced by querySelectorAll('*'). This matches the indices returned by
 * `getSelectedElementIndices`, so highlighted indices map directly to board elements.
 */
export function parseBoardFromHtml(
  phaseHtml: string,
  containerSelector: string,
  itemTag: string,
): BoardLayout {
  const root = buildPhaseDom(phaseHtml);
  const allElements = Array.from(root.querySelectorAll('*'));

  const containers = Array.from(root.querySelectorAll(containerSelector)).map((container) => ({
    htmlIndex: allElements.indexOf(container),
    tag: container.tagName.toLowerCase(),
    items: Array.from(container.querySelectorAll(itemTag)).map((item) => ({
      htmlIndex: allElements.indexOf(item),
      itemCode: classesToItemCode(item.classList),
    })),
  }));

  return { containers };
}
