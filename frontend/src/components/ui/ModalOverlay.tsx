import { cn } from '../../utils/styles';

interface ModalOverlayProps {
  onClick?: () => void;
  className?: string;
}

/** Full-screen backdrop rendered behind floating dialogs. */
export default function ModalOverlay({ onClick, className = 'bg-black/30' }: ModalOverlayProps) {
  return <div className={cn('fixed inset-0 z-200', className)} onClick={onClick} />;
}
