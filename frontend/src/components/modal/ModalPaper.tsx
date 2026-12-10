import type { ReactNode } from 'react';
import { PiXLogoFill } from 'react-icons/pi';
import { TiArrowBackOutline } from 'react-icons/ti';
import { paperImage } from '../../assets';
import { messages } from '../../locale/pt-BR';
import { cn } from '../../utils/styles';

interface ModalPaperProps {
  open: boolean;
  onClose?: () => void;
  onBack?: () => void;
  darkenBackground?: boolean;
  children?: ReactNode;
}

/** A modal drawn on a sheet of paper, with close and optional back buttons. */
export default function ModalPaper({ open, onClose, onBack, darkenBackground, children }: ModalPaperProps) {
  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center">
      <div className={cn('absolute inset-0', darkenBackground ? 'bg-black/50' : 'bg-transparent')} onClick={onClose} />
      <div className="relative w-240 h-180 overflow-hidden">
        <img
          src={paperImage}
          alt={messages.phase.paperAlt}
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-180 rotate-90 object-cover"
        />
        <div className="absolute z-10 top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-180 h-130">{children}</div>
        {onBack && (
          <button
            type="button"
            onClick={onBack}
            aria-label={messages.common.back}
            className="absolute z-20 bottom-20 left-15 text-amber-900 text-4xl cursor-pointer hover:text-amber-700 transition-colors duration-200"
          >
            <TiArrowBackOutline />
          </button>
        )}
        <button
          type="button"
          onClick={onClose}
          aria-label={messages.common.close}
          className="absolute z-20 bottom-20 right-15 text-red-800 text-4xl cursor-pointer hover:text-red-600 transition-colors duration-200"
        >
          <PiXLogoFill />
        </button>
      </div>
    </div>
  );
}
