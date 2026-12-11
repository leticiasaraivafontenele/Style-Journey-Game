import {
  character1Image,
  character2Image,
  character3Image,
  character4Image,
  character5Image,
  character6Image,
  character7Image,
  character8Image,
} from '../assets';

export interface Avatar {
  id: number;
  image: string;
}

export const DEFAULT_AVATAR_ID = 1;

export const AVATARS: Avatar[] = [
  character1Image,
  character2Image,
  character3Image,
  character4Image,
  character5Image,
  character6Image,
  character7Image,
  character8Image,
].map((image, index) => ({ id: index + 1, image }));

export const getAvatarImage = (id: number): string | undefined =>
  AVATARS.find((avatar) => avatar.id === id)?.image;
