import ModalPaper from './ModalPaper';

interface ModalScrollProps {
  open: boolean;
  title: string;
  description: string;
  onClose: () => void;
  onBack?: () => void;
}

export default function ModalScroll({ open, title, description, onClose, onBack }: ModalScrollProps) {
  return (
    <ModalPaper open={open} onClose={onClose} onBack={onBack} darkenBackground>
      <div className="flex flex-col items-center justify-center h-full gap-6 px-12 text-center">
        <h2 className="text-3xl font-black font-start text-amber-900 leading-snug">{title}</h2>
        <p className="text-amber-900 font-medium text-lg leading-relaxed max-w-xl">{description}</p>
      </div>
    </ModalPaper>
  );
}
