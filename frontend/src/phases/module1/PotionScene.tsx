import { useMemo, useState } from 'react';
import type { CSSProperties, MouseEvent } from 'react';
import {
  potionBlueImage,
  potionBlueTagImage,
  potionGreenImage,
  potionGreenTagImage,
  potionRedImage,
  potionRedTagImage,
} from '../../assets';
import TerminalSimulator from '../../components/phase/TerminalSimulator';
import FitToHeight from '../../components/ui/FitToHeight';
import { cn } from '../../utils/styles';
import { renderHtml, selectKeys } from '../htmlTree';
import type { HtmlNode } from '../htmlTree';
import type { PhaseResult, SceneProps } from '../types';
import { FURNITURE_SLOTS, childKey, isBox } from './board';
import type { FurnitureSlot, PotionBoard, Potion, PotionSprite } from './board';
import { parseHover } from './validateSelector';

const POTION_IMAGES: Record<PotionSprite, string> = {
  red: potionRedImage,
  blue: potionBlueImage,
  green: potionGreenImage,
  redTag: potionRedTagImage,
  blueTag: potionBlueTagImage,
  greenTag: potionGreenTagImage,
};

const RING_CLASSES: Record<PhaseResult, string> = {
  idle: 'ring-2 ring-blue-400 shadow-blue-400 shadow-xl/50',
  correct: 'ring-2 ring-green-500 shadow-green-500 shadow-xl/50',
  incorrect: 'ring-2 ring-red-500 shadow-red-500 shadow-xl/50',
};

const SLOT_BASELINE: Record<FurnitureSlot, number> = {
  topShelf: 0.175,
  bottomShelf: 0.4,
  table: 0.66,
};

const SCENE_STYLE = {
  '--bg-height': 'max(100dvh, 100vw * 935 / 1935)',
  '--bg-top': '(100dvh - var(--bg-height)) / 2',
  '--slot-height': `min(var(--bg-height) * 0.126, 7vw, var(--bg-top) + var(--bg-height) * ${SLOT_BASELINE.topShelf} - 1dvh)`,
} as CSSProperties;

const slotStyle = (slot: FurnitureSlot): CSSProperties => ({
  height: 'calc(var(--slot-height))',
  top: `calc(var(--bg-top) + var(--bg-height) * ${SLOT_BASELINE[slot]} - var(--slot-height))`,
});

const isHovered = (key: string, hoveredKey: string | null): boolean =>
  hoveredKey !== null && (hoveredKey === key || hoveredKey.startsWith(`${key}.`));

interface PotionSceneProps extends SceneProps {
  board: PotionBoard;
  tree: HtmlNode;
  solution: string;
}

export default function PotionScene({ board, tree, solution, answer, result }: PotionSceneProps) {
  const [hoveredKey, setHoveredKey] = useState<string | null>(null);
  const html = useMemo(() => renderHtml(tree), [tree]);
  const shown = useMemo(() => parseHover(result === 'incorrect' ? answer : solution), [answer, solution, result]);
  const highlighted = useMemo(() => selectKeys(tree, shown.base) ?? new Set<string>(), [tree, shown]);
  const ring = RING_CLASSES[result];

  const ringFor = (key: string) =>
    highlighted.has(key) && (!shown.hover || isHovered(key, hoveredKey)) && ring;

  const trackHover = (event: MouseEvent<HTMLDivElement>) => {
    const target = (event.target as HTMLElement).closest<HTMLElement>('[data-key]');
    setHoveredKey(target?.dataset.key ?? null);
  };

  const renderPotion = (potion: Potion, key: string) => (
    <div key={key} data-key={key} className="relative h-full aspect-square">
      <img
        src={POTION_IMAGES[potion.sprite]}
        alt={potion.sprite}
        className={cn('h-full w-full object-contain rounded-sm transition-all duration-300', ringFor(key))}
      />
      {potion.id && (
        <span className="absolute left-1/2 top-[67%] -translate-x-1/2 -translate-y-1/2 max-w-[36%] truncate text-[calc(var(--slot-height)*0.1)] font-bold leading-none text-amber-950 pointer-events-none select-none">
          {potion.id}
        </span>
      )}
    </div>
  );

  return (
    <>
      <div
        className="absolute inset-y-0 left-[5.5vw] w-[32vw]"
        style={SCENE_STYLE}
        onMouseOver={trackHover}
        onMouseLeave={() => setHoveredKey(null)}
      >
        {FURNITURE_SLOTS.map((slot) => (
          <div
            key={slot}
            data-key={slot}
            className={cn(
              'absolute w-full flex items-end gap-2 px-2 rounded-sm transition-all duration-300',
              ringFor(slot),
            )}
            style={slotStyle(slot)}
          >
            {board[slot].items.map((item, index) => {
              const key = childKey(slot, index);
              if (!isBox(item)) return renderPotion(item, key);

              return (
                <div
                  key={key}
                  data-key={key}
                  className={cn(
                    'h-[85%] flex items-end gap-1 px-1 border-4 border-amber-800 bg-amber-950/40 rounded-sm transition-all duration-300',
                    ringFor(key),
                  )}
                >
                  {item.items.map((potion, potionIndex) => renderPotion(potion, childKey(key, potionIndex)))}
                </div>
              );
            })}
          </div>
        ))}
      </div>

      <FitToHeight className="absolute inset-y-[3dvh] right-[1.5vw] w-[20.6vw] justify-end">
        <TerminalSimulator title="html" code={html} />
      </FitToHeight>
    </>
  );
}
