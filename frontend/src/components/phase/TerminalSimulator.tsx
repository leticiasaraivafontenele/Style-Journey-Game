import type { TerminalCode } from '../../phases/terminal';
import { cn } from '../../utils/styles';

interface TerminalSimulatorProps {
  title: string;
  code: TerminalCode | string;
  value?: string;
  onChange?: (value: string) => void;
  inputClassName?: string;
}

export default function TerminalSimulator({ title, code, value = '', onChange, inputClassName }: TerminalSimulatorProps) {
  const { before, after, hasInput } = typeof code === 'string' ? { before: code, after: '', hasInput: false } : code;

  return (
    <div className="rounded-md overflow-hidden shadow-lg font-mono w-full text-sm">
      <div className="flex items-center gap-2 bg-amber-900 px-3 py-1">
        <span className="w-3 h-3 rounded-full bg-red-500" />
        <span className="w-3 h-3 rounded-full bg-yellow-400" />
        <span className="w-3 h-3 rounded-full bg-green-500" />
        <span className="ml-2 text-gray-200 tracking-wide">{title}</span>
      </div>

      <pre className="bg-red-950 text-white px-5 py-2 min-h-24 leading-5 whitespace-pre-wrap font-mono">
        {before}
        {hasInput && (
          <input
            type="text"
            value={value}
            onChange={(e) => onChange?.(e.target.value)}
            readOnly={!onChange}
            className={cn('bg-transparent border border-white rounded-sm text-white h-5.5 align-middle w-[38ch] max-w-[calc(100%-4ch)]', inputClassName)}
            spellCheck={false}
            autoComplete="off"
            autoCorrect="off"
            aria-label={title}
          />
        )}
        {after}
      </pre>
    </div>
  );
}
