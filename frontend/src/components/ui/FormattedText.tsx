import { decodePhaseHtml } from '../../utils/phaseHtml';

/** Matches `##text##` markers, which are rendered as highlighted code. */
const HIGHLIGHT_PATTERN = /(##[^#]+##)/g;

const isHighlight = (part: string) => part.startsWith('##') && part.endsWith('##');

/** Renders phase text, turning /n into line breaks, /tab into indentation and ##x## into highlights. */
export default function FormattedText({ text }: { text?: string }) {
  if (!text) return null;

  return decodePhaseHtml(text)
    .split('\n')
    .map((line, lineIndex) => (
      <span key={lineIndex}>
        {lineIndex > 0 && <br />}
        {line.split(HIGHLIGHT_PATTERN).map((part, partIndex) =>
          isHighlight(part) ? (
            <span key={partIndex} className="bg-yellow-600 text-white font-semibold px-1 rounded-sm">
              {part.slice(2, -2)}
            </span>
          ) : (
            <span key={partIndex}>{part}</span>
          ),
        )}
      </span>
    ));
}
