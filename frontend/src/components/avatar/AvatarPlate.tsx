import { gearImage, wood1Image, wood2Image } from '../../assets';
import { getAvatarImage } from '../../constants/avatars';
import { messages } from '../../locale/pt-BR';
import { bgImage } from '../../utils/styles';

interface AvatarPlateProps {
  username: string | null;
  avatarId: number;
  level: number;
  onSettingsClick: () => void;
}

/** HUD shown on the map: player info on the left and the settings button on the right. */
export default function AvatarPlate({ username, avatarId, level, onSettingsClick }: AvatarPlateProps) {
  const avatarImage = getAvatarImage(avatarId);

  return (
    <>
      <div
        className="fixed z-50 top-4 left-4 flex items-center gap-2 px-3 py-2 rounded-xl shadow-lg min-w-[200px] min-h-[110px]"
        style={bgImage(wood1Image)}
      >
        {avatarImage && <img src={avatarImage} alt={messages.common.avatarAlt} className="w-16 h-16 object-contain" />}
        <div className="flex flex-col bg-yellow-600/20 p-3 rounded-md">
          {username && (
            <span className="text-black font-start font-bold text-base leading-tight drop-shadow-sm max-w-30 truncate">
              {username}
            </span>
          )}
          <span className="text-black font-start font-black text-xl leading-tight drop-shadow-sm max-w-30 truncate">
            {messages.map.hud.levelPrefix} {level}
          </span>
        </div>
      </div>

      <button
        type="button"
        onClick={onSettingsClick}
        aria-label={messages.map.hud.settings}
        className="fixed z-50 top-4 right-4 w-14 h-14 min-w-[120px] min-h-[90px] flex items-center justify-center rounded-xl shadow-lg hover:brightness-110 active:scale-95 transition-all duration-150 cursor-pointer"
        style={bgImage(wood2Image)}
      >
        <img src={gearImage} alt="" className="w-13 h-13 object-contain" />
      </button>
    </>
  );
}
