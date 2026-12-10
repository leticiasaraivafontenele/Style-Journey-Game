import { baseGrayImage, baseGreenImage, baseOrangeImage } from '../../assets';

export interface PhaseStatus {
  discImage: string;
  textColor: string;
  canAccess: boolean;
  showStars: boolean;
  showAvatar: boolean;
}

/** Completed phases are green, the next playable phase is orange and the rest are locked. */
export function getPhaseStatus(phaseId: number, userLevel: number): PhaseStatus {
  if (phaseId <= userLevel) {
    return { discImage: baseGreenImage, textColor: 'text-lime-700', canAccess: true, showStars: true, showAvatar: false };
  }
  if (phaseId === userLevel + 1) {
    return { discImage: baseOrangeImage, textColor: 'text-orange-600', canAccess: true, showStars: false, showAvatar: true };
  }
  return { discImage: baseGrayImage, textColor: 'text-gray-600', canAccess: false, showStars: false, showAvatar: false };
}
