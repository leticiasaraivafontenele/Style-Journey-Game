import type { ReactNode } from 'react';

export function HighlightedText({ children }: { children: ReactNode }) {
  return <span className="bg-yellow-600 text-white font-semibold px-1 rounded-sm">{children}</span>;
}

export function TagText({ children }: { children: ReactNode }) {
  return (
    <HighlightedText>
      &lt;{children}&gt;
    </HighlightedText>
  );
}
