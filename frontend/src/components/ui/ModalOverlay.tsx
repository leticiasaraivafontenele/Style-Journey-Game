import { cn } from '../../utils/styles';

interface ModalOverlayProps {
  onClick?: () => void;
  className?: string;
}

export default function ModalOverlay({ onClick, className = 'bg-black/30' }: ModalOverlayProps) {
  return <div className={cn('fixed inset-0 z-200', className)} onClick={onClick} />;
}
