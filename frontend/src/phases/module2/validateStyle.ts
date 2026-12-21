import { messages } from '../../locale/pt-BR';
import type { Validator } from '../types';

const GENERIC_FONTS = new Set(['serif', 'sans-serif', 'monospace', 'cursive', 'fantasy', 'system-ui']);

const COMPARED_AS_DECLARED = new Set(['font-style']);

const SYNONYMS: Record<string, Record<string, string>> = {
  'list-style-type': { 'lower-alpha': 'lower-latin', 'upper-alpha': 'upper-latin' },
  'text-align': { start: 'left', end: 'right' },
};

const parseDeclarations = (css: string): string[] => {
  const element = document.createElement('span');
  element.style.cssText = css;
  return Array.from(element.style);
};

const normalizeFont = (font: string): string => {
  const name = font.trim().toLowerCase();
  const unquoted = name.replace(/^(["'])(.*)\1$/, '$2');
  return name !== unquoted && GENERIC_FONTS.has(unquoted) ? `"${unquoted}"` : unquoted;
};

const normalize = (property: string, value: string): string => {
  if (property === 'font-family') {
    const fonts = value.split(',').map(normalizeFont);
    return `${fonts[0]}, ${fonts[fonts.length - 1]}`;
  }
  return SYNONYMS[property]?.[value] ?? value;
};

const computeStyle = (css: string, properties: string[]): string[] => {
  const host = document.createElement('div');
  const probe = document.createElement('span');
  host.style.cssText = 'all: initial; display: none;';
  probe.style.cssText = css;
  host.append(probe);
  document.body.append(host);

  const computed = getComputedStyle(probe);
  const values = properties.map((property) => {
    const source = COMPARED_AS_DECLARED.has(property) ? probe.style : computed;
    return normalize(property, source.getPropertyValue(property));
  });
  host.remove();
  return values;
};

export const validateStyle = (baseStyle: string, solution: string): Validator => {
  const properties = parseDeclarations(solution);
  const expected = computeStyle(`${baseStyle};${solution}`, properties);

  const validate: Validator = (answer) =>
    computeStyle(`${baseStyle};${answer}`, properties).every((value, index) => value === expected[index]);

  if (import.meta.env.DEV && validate('')) {
    throw new Error(`validateStyle: a solução "${solution}" é inválida ou já é atendida pelo baseStyle.`);
  }

  return validate;
};

export const explainStyleError = (solution: string, answer: string): string => {
  const declared = parseDeclarations(answer);
  if (declared.length === 0) return messages.phase.invalidDeclaration;

  const expected = new Set(parseDeclarations(solution));
  return declared.some((property) => expected.has(property))
    ? messages.phase.incorrectValue
    : messages.phase.incorrectProperty;
};
