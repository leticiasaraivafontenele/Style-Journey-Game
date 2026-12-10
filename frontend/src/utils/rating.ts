export type StarRatingValue = 'perfect' | 'ok' | 'bad';

/** Maps the AI quality score (1–3) to a star rating. Missing scores count as perfect. */
export function qualityToRating(quality?: number | null): StarRatingValue {
  if (quality === 1) return 'bad';
  if (quality === 2) return 'ok';
  return 'perfect';
}
