export type StarRatingValue = 'perfect' | 'ok' | 'bad';

export function qualityToRating(quality?: number | null): StarRatingValue {
  if (quality === 1) return 'bad';
  if (quality === 2) return 'ok';
  return 'perfect';
}
