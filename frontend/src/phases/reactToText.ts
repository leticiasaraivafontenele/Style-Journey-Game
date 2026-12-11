import { isValidElement } from 'react';
import type { ReactNode } from 'react';
import { TagText } from '../components/phase/HighlightedText';

const BLOCK_TAGS = new Set(['p', 'br', 'div', 'li']);

function walk(node: ReactNode): string {
  if (node === null || node === undefined || typeof node === 'boolean') return '';
  if (typeof node === 'string' || typeof node === 'number' || typeof node === 'bigint') return String(node);
  if (Array.isArray(node)) return node.map(walk).join('');

  if (isValidElement<{ children?: ReactNode }>(node)) {
    const inner = walk(node.props.children);
    if (node.type === TagText) return `<${inner}>`;
    if (typeof node.type === 'string' && BLOCK_TAGS.has(node.type)) return ` ${inner} `;
    return inner;
  }

  return '';
}

export const reactToText = (node: ReactNode): string => walk(node).replace(/\s+/g, ' ').trim();
