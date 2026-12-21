import type { ReactNode } from 'react';
import { useFitScale } from '../../hooks/useFitScale';
import { cn } from '../../utils/styles';

interface FitToHeightProps {
  children: ReactNode;
  className?: string;
}

export default function FitToHeight({ children, className }: FitToHeightProps) {
  const { containerRef, measureRef, contentRef } = useFitScale();

  return (
    <div ref={containerRef} className={cn('flex flex-col min-h-0', className)}>
      <div ref={measureRef} className="shrink-0">
        <div ref={contentRef} className="flow-root">
          {children}
        </div>
      </div>
    </div>
  );
}
