import { cn } from '../../utils/styles';
import FormattedText from '../ui/FormattedText';

interface TerminalSimulatorProps {
  title: string;
  /** Code shown above the input (or the whole content when read-only). */
  before?: string;
  /** Code shown after the input; its first line stays on the input's line. */
  after?: string;
  value?: string;
  /** When omitted the terminal is read-only and no input is rendered. */
  onChange?: (value: string) => void;
  inputClassName?: string;
}

const splitFirstLine = (text?: string): [string, string] => {
  const [first = '', ...rest] = text ? text.split(/\/n|\n/) : [];
  return [first, rest.join('\n')];
};

export default function TerminalSimulator({
  title,
  before,
  after,
  value = '',
  onChange,
  inputClassName,
}: TerminalSimulatorProps) {
  const [firstAfterLine, remainingAfterLines] = splitFirstLine(after);

  return (
    <div className="rounded-md overflow-hidden shadow-lg font-mono w-full text-sm">
      <div className="flex items-center gap-2 bg-amber-900 px-3 py-1">
        <span className="w-3 h-3 rounded-full bg-red-500" />
        <span className="w-3 h-3 rounded-full bg-yellow-400" />
        <span className="w-3 h-3 rounded-full bg-green-500" />
        <span className="ml-2 text-gray-200 tracking-wide">{title}</span>
      </div>

      <div className="bg-red-950 text-white px-5 py-2 min-h-24 flex flex-col gap-1">
        {before && (
          <p className="leading-5 whitespace-pre-wrap">
            <FormattedText text={before} />
          </p>
        )}

        {onChange && (
          <>
            <div className="flex">
              <input
                type="text"
                value={value}
                onChange={(e) => onChange(e.target.value)}
                className={cn('bg-transparent border border-white rounded-sm text-white h-4 min-w-10', inputClassName)}
                spellCheck={false}
                autoComplete="off"
                autoCorrect="off"
                aria-label={title}
              />
              {firstAfterLine && (
                <span className="text-white leading-5">
                  <FormattedText text={firstAfterLine} />
                </span>
              )}
            </div>
            {remainingAfterLines && (
              <p className="leading-5 whitespace-pre-wrap">
                <FormattedText text={remainingAfterLines} />
              </p>
            )}
          </>
        )}
      </div>
    </div>
  );
}
