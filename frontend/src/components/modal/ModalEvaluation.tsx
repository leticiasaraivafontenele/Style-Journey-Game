import { wood3Image } from '../../assets';
import { messages } from '../../locale/pt-BR';
import { qualityToRating } from '../../utils/rating';
import { bgImage } from '../../utils/styles';
import StarRating from '../phase/StarRating';
import Button from '../ui/Button';
import ModalOverlay from '../ui/ModalOverlay';

interface ModalEvaluationProps {
  open: boolean;
  quality: number | null;
  evaluation: string | null;
  onClose: () => void;
}

export default function ModalEvaluation({ open, quality, evaluation, onClose }: ModalEvaluationProps) {
  if (!open) return null;

  return (
    <>
      <ModalOverlay onClick={onClose} className="bg-black/40" />
      <div
        role="dialog"
        aria-modal="true"
        className="fixed z-201 top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 px-16 pt-20 rounded-xl w-120 h-120 flex flex-col items-center justify-center gap-4 [image-rendering:pixelated]"
        style={bgImage(wood3Image)}
      >
        <h3 className="text-xl font-start font-bold text-white drop-shadow">{messages.evaluation.title}</h3>

        <div className="bg-amber-900/80 rounded-md px-3 py-2">
          <StarRating rating={qualityToRating(quality)} />
        </div>

        {evaluation && (
          <p className="text-base font-medium text-black text-center bg-orange-900/30 rounded-md p-3">{evaluation}</p>
        )}

        <Button size="sm" className="px-6" onClick={onClose}>
          {messages.evaluation.continue}
        </Button>
      </div>
    </>
  );
}
