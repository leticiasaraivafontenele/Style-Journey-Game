export const INPUT = Symbol('terminal-input');

export interface TerminalCode {
  before: string;
  after: string;
  hasInput: boolean;
}

const INPUT_SENTINEL = '\u0000';

const dedent = (text: string): string => {
  const lines = text.split('\n');
  if (lines[0].trim() === '') lines.shift();
  if (lines.length && lines[lines.length - 1].trim() === '') lines.pop();

  const indents = lines.filter((line) => line.trim() !== '').map((line) => line.match(/^ */)![0].length);
  const minIndent = indents.length ? Math.min(...indents) : 0;
  return lines.map((line) => line.slice(minIndent)).join('\n');
};

export function terminal(strings: TemplateStringsArray, ...values: (typeof INPUT | string)[]): TerminalCode {
  const raw = strings.reduce(
    (text, part, i) => text + part + (i < values.length ? (values[i] === INPUT ? INPUT_SENTINEL : String(values[i])) : ''),
    '',
  );
  const [before, after, ...extra] = dedent(raw).split(INPUT_SENTINEL);

  if (import.meta.env.DEV && extra.length) {
    throw new Error('terminal: use no máximo um ${INPUT} por terminal.');
  }

  return { before, after: after ?? '', hasInput: after !== undefined };
}
