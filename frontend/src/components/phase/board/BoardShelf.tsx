import {
  potionBlueImage,
  potionBlueTagImage,
  potionGreenImage,
  potionGreenTagImage,
  potionRedImage,
  potionRedTagImage,
} from '../../../assets';
import type { BoardContainer, HighlightTone, ItemCode } from '../../../types/board';
import { cn } from '../../../utils/styles';

const ITEM_IMAGES: Record<ItemCode, string> = {
  r: potionRedImage,
  b: potionBlueImage,
  g: potionGreenImage,
  ri: potionRedTagImage,
  bi: potionBlueTagImage,
  gi: potionGreenTagImage,
};

// Full class strings so Tailwind can detect them at build time.
const RING_CLASSES: Record<HighlightTone, string> = {
  blue: 'ring-2 ring-blue-400 shadow-blue-400 shadow-xl/50',
  green: 'ring-2 ring-green-500 shadow-green-500 shadow-xl/50',
  red: 'ring-2 ring-red-500 shadow-red-500 shadow-xl/50',
};

interface BoardShelfProps {
  shelf: BoardContainer;
  highlighted: ReadonlySet<number>;
  tone: HighlightTone;
}

export default function BoardShelf({ shelf, highlighted, tone }: BoardShelfProps) {
  const ring = RING_CLASSES[tone];

  return (
    <div
      className={cn(
        'h-30 w-full flex items-end gap-2 px-2 rounded-sm transition-all duration-300',
        highlighted.has(shelf.htmlIndex) && ring,
      )}
    >
      {shelf.items.map((item) => (
        <img
          key={item.htmlIndex}
          src={ITEM_IMAGES[item.itemCode]}
          alt={item.itemCode}
          className={cn(
            'h-full object-contain rounded-sm transition-all duration-300',
            highlighted.has(item.htmlIndex) && ring,
          )}
        />
      ))}
    </div>
  );
}
