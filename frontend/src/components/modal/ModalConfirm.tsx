import { wood3Image } from '../../assets';
import { messages } from '../../locale/pt-BR';
import { bgImage } from '../../utils/styles';
import Button from '../ui/Button';
import ModalOverlay from '../ui/ModalOverlay';

interface ModalConfirmProps {
  open: boolean;
  title: string;
  message: string;
  confirmLabel?: string;
  cancelLabel?: string;
  onConfirm: () => void;
  onCancel: () => void;
  isLoading?: boolean;
}

export default function ModalConfirm({
  open,
  title,
  message,
  confirmLabel = messages.common.confirm,
  cancelLabel = messages.common.cancel,
  onConfirm,
  onCancel,
  isLoading = false,
}: ModalConfirmProps) {
  if (!open) return null;

  return (
    <>
      <ModalOverlay onClick={onCancel} />
      <div
        role="dialog"
        aria-modal="true"
        className="fixed z-201 top-4 right-4 px-20 pt-17 pb-8 rounded-xl w-80 h-80 flex flex-col justify-around items-start gap-1 [image-rendering:pixelated]"
        style={bgImage(wood3Image)}
      >
        <div className="bg-orange-900/20 rounded-md p-1">
          <h3 className="text-xl font-start font-bold text-black mb-1">{title}</h3>
          <p className="text-base font-medium text-black mb-4">{message}</p>
        </div>

        <div className="flex gap-3 justify-center self-center">
          <Button size="sm" onClick={onCancel} disabled={isLoading}>
            {cancelLabel}
          </Button>
          <Button size="sm" variant="danger" onClick={onConfirm} disabled={isLoading}>
            {isLoading ? messages.common.wait : confirmLabel}
          </Button>
        </div>
      </div>
    </>
  );
}
