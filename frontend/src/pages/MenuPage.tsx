import { useState } from 'react';
import { logoOutlineImage, menuBackgroundImage } from '../assets';
import AuthForms from '../components/auth/AuthForms';
import ModalPaper from '../components/modal/ModalPaper';
import Button from '../components/ui/Button';
import FullScreen from '../components/ui/FullScreen';
import { messages } from '../locale/pt-BR';
import { cn } from '../utils/styles';

export default function MenuPage() {
  const [isAuthOpen, setIsAuthOpen] = useState(false);

  return (
    <FullScreen background={menuBackgroundImage}>
      <img
        src={logoOutlineImage}
        alt={messages.common.logoAlt}
        className={cn('object-cover transition-all duration-1000 ease-in-out', isAuthOpen ? 'hidden' : 'w-150 h-150')}
      />
      <div
        className={cn(
          'absolute bottom-2/8 transition-opacity duration-200',
          isAuthOpen ? 'opacity-0 pointer-events-none' : 'opacity-100',
        )}
      >
        <Button className="text-xl" onClick={() => setIsAuthOpen(true)}>
          {messages.menu.play}
        </Button>
      </div>

      <ModalPaper open={isAuthOpen} onClose={() => setIsAuthOpen(false)}>
        <AuthForms />
      </ModalPaper>
    </FullScreen>
  );
}
