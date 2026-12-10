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
