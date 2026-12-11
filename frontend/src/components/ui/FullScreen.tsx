import type { ReactNode } from 'react';
import { cn, bgImage } from '../../utils/styles';

interface FullScreenProps {
  background: string;
  children: ReactNode;
  className?: string;
}

export default function FullScreen({ background, children, className }: FullScreenProps) {
  return (
    <div
      className={cn('min-h-screen flex flex-col items-center justify-center relative overflow-hidden', className)}
      style={bgImage(background)}
    >
      {children}
    </div>
  );
}
