import { useNavigate } from 'react-router';
import { phasePath } from '../../constants/routes';
import type { PhaseDefinition } from '../../phases/types';
import { qualityToRating } from '../../utils/rating';
import { cn } from '../../utils/styles';
import StarRating from '../phase/StarRating';
import { getDiscPosition } from './discPath';
import { getPhaseStatus } from './phaseStatus';

interface PhaseDiscProps {
  phase: PhaseDefinition<unknown>;
  index: number;
  total: number;
  moduleId: number;
  userLevel: number;
  avatarImage?: string;
  quality: number | null;
}

export default function PhaseDisc({
  phase,
  index,
  total,
  moduleId,
  userLevel,
  avatarImage,
  quality,
}: PhaseDiscProps) {
  const navigate = useNavigate();
  const { top, left } = getDiscPosition(index, total);
  const { discImage, textColor, canAccess, showStars, showAvatar } = getPhaseStatus(phase.id, userLevel);

  return (
    <button
      type="button"
      className="absolute z-10 -translate-x-1/2 -translate-y-1/2 flex flex-col items-center cursor-pointer bg-transparent border-none p-0"
      style={{ top, left }}
      title={phase.title}
      onClick={() => navigate(phasePath(moduleId, phase.id))}
      disabled={!canAccess}
    >
      {showAvatar && avatarImage && (
        <img src={avatarImage} alt="" className="absolute z-5 w-27 bottom-20 hover:opacity-60 transition-opacity" />
      )}
      <img src={discImage} alt={phase.title} className="w-30 h-30 drop-shadow-lg [image-rendering:pixelated]" />
      {showStars && <StarRating className="absolute -bottom-1" rating={qualityToRating(quality)} />}
      <span className={cn('absolute bottom-13 text-2xl font-bold font-start drop-shadow text-center', textColor)}>
        {phase.id}
      </span>
    </button>
  );
}
