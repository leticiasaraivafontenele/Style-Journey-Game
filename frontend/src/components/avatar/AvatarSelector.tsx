import { TiArrowBackOutline, TiArrowForwardOutline } from 'react-icons/ti';
import { AVATARS } from '../../constants/avatars';
import { format, messages } from '../../locale/pt-BR';
import { cn } from '../../utils/styles';

interface AvatarSelectorProps {
  selectedAvatarId: number;
  onAvatarSelect: (avatarId: number) => void;
  disabled?: boolean;
}

const ARROW_CLASSES = 'text-gray-800 hover:text-yellow-600 font-bold cursor-pointer disabled:cursor-not-allowed';

export default function AvatarSelector({ selectedAvatarId, onAvatarSelect, disabled = false }: AvatarSelectorProps) {
  const currentIndex = Math.max(
    AVATARS.findIndex((avatar) => avatar.id === selectedAvatarId),
    0,
  );
  const currentAvatar = AVATARS[currentIndex];

  const selectByOffset = (offset: number) => {
    const index = (currentIndex + offset + AVATARS.length) % AVATARS.length;
    onAvatarSelect(AVATARS[index].id);
  };

  return (
    <div className="flex flex-col items-center space-y-1 w-full">
      <span className="block text-sm font-medium text-gray-700">{messages.avatar.select}</span>

      <div className="flex items-center justify-center">
        <button
          type="button"
          onClick={() => selectByOffset(-1)}
          disabled={disabled}
          className={ARROW_CLASSES}
          aria-label={messages.avatar.previous}
        >
          <TiArrowBackOutline className="text-lg" />
        </button>

        <div className="w-32 h-32 mx-4 rounded-lg flex items-center justify-center overflow-hidden border-2 border-black">
          <img
            src={currentAvatar.image}
            alt={format(messages.avatar.option, { id: currentAvatar.id })}
            className="w-full h-full object-contain"
          />
        </div>

        <button
          type="button"
          onClick={() => selectByOffset(1)}
          disabled={disabled}
          className={ARROW_CLASSES}
          aria-label={messages.avatar.next}
        >
          <TiArrowForwardOutline className="text-lg" />
        </button>
      </div>

      <div className="flex space-x-2">
        {AVATARS.map((avatar, index) => (
          <button
            key={avatar.id}
            type="button"
            onClick={() => onAvatarSelect(avatar.id)}
            disabled={disabled}
            aria-label={format(messages.avatar.option, { id: avatar.id })}
            aria-pressed={index === currentIndex}
            className={cn(
              'w-3 h-3 rounded-full transition-all duration-200 cursor-pointer disabled:cursor-not-allowed',
              index === currentIndex ? 'bg-yellow-600 scale-125' : 'bg-gray-300 hover:bg-gray-400',
            )}
          />
        ))}
      </div>
    </div>
  );
}
