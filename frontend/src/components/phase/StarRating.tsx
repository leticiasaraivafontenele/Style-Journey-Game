import { FaRegStar, FaStar } from 'react-icons/fa';
import type { StarRatingValue } from '../../utils/rating';
import { cn } from '../../utils/styles';

interface StarRatingProps {
  rating?: StarRatingValue;
  className?: string;
}

const STAR_COUNT = 3;
const STAR_SIZE = 32;

const FILLED_COUNT: Record<StarRatingValue, number> = {
  bad: 1,
  ok: 2,
  perfect: 3,
};

export default function StarRating({ rating, className }: StarRatingProps) {
  const filledCount = rating ? FILLED_COUNT[rating] : 0;

  return (
    <div className={cn('flex items-center gap-1', className)}>
      {Array.from({ length: STAR_COUNT }, (_, i) =>
        i < filledCount ? (
          <FaStar key={i} size={STAR_SIZE} className="text-yellow-300" />
        ) : (
          <FaRegStar key={i} size={STAR_SIZE} className="text-white" />
        ),
      )}
    </div>
  );
}
