import { useMemo } from 'react';
import {
  potionBlueImage,
  potionBlueTagImage,
  potionGreenImage,
  potionGreenTagImage,
  potionRedImage,
  potionRedTagImage,
} from '../../assets';
import TerminalSimulator from '../../components/phase/TerminalSimulator';
import { cn } from '../../utils/styles';
import { renderHtml, selectKeys } from '../htmlTree';
import type { HtmlNode } from '../htmlTree';
import type { PhaseResult, SceneProps } from '../types';
import { FURNITURE_SLOTS, potionKey } from './board';
import type { PotionBoard, PotionSprite } from './board';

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

interface PotionSceneProps extends SceneProps {
  board: PotionBoard;
  tree: HtmlNode;
  solution: string;
}

export default function PotionScene({ board, tree, solution, answer, result }: PotionSceneProps) {
  const html = useMemo(() => renderHtml(tree), [tree]);
  const highlighted = useMemo(
    () => selectKeys(tree, result === 'incorrect' ? answer : solution) ?? new Set<string>(),
    [tree, solution, answer, result],
  );
  const ring = RING_CLASSES[result];

  return (
    <>
      <div className="h-[65vh] mt-3 ml-20 flex flex-col justify-between w-[60%]">
        {FURNITURE_SLOTS.map((slot) => (
          <div
            key={slot}
            className={cn(
              'h-30 w-full flex items-end gap-2 px-2 rounded-sm transition-all duration-300',
              highlighted.has(slot) && ring,
            )}
          >
            {board[slot].items.map((potion, index) => (
              <img
                key={index}
                src={POTION_IMAGES[potion.sprite]}
                alt={potion.sprite}
                className={cn(
                  'h-full object-contain rounded-sm transition-all duration-300',
                  highlighted.has(potionKey(slot, index)) && ring,
                )}
              />
            ))}
          </div>
        ))}
      </div>

      <div className="absolute bottom-6 right-6 w-72">
        <TerminalSimulator title="html" code={html} />
      </div>
    </>
  );
}
