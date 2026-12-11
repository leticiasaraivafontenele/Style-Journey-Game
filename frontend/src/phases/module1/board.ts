import type { HtmlNode } from '../htmlTree';

export const POTION = {
  red: 'red',
  blue: 'blue',
  green: 'green',
  redTag: 'redTag',
  blueTag: 'blueTag',
  greenTag: 'greenTag',
} as const;

export type PotionSprite = (typeof POTION)[keyof typeof POTION];

export interface HtmlAttrs {
  id?: string;
  class?: string;
}

export interface Potion extends HtmlAttrs {
  sprite: PotionSprite;
}

export interface Furniture extends HtmlAttrs {
  items: Potion[];
}

export interface PotionBoard {
  topShelf: Furniture;
  bottomShelf: Furniture;
  table: Furniture;
}

export type FurnitureSlot = keyof PotionBoard;

export const FURNITURE_SLOTS: readonly FurnitureSlot[] = ['topShelf', 'bottomShelf', 'table'];

const FURNITURE_TAG: Record<FurnitureSlot, string> = {
  topShelf: 'prateleira',
  bottomShelf: 'prateleira',
  table: 'mesa',
};

export const ROOM_TAG = 'escritório';
export const POTION_TAG = 'poção';

export const potionKey = (slot: FurnitureSlot, index: number): string => `${slot}.${index}`;

export const potionBoardToTree = (board: PotionBoard): HtmlNode => ({
  key: 'room',
  tag: ROOM_TAG,
  children: FURNITURE_SLOTS.map((slot) => {
    const { items, ...attrs } = board[slot];
    return {
      key: slot,
      tag: FURNITURE_TAG[slot],
      ...attrs,
      children: items.map((potion, index) => ({
        key: potionKey(slot, index),
        tag: POTION_TAG,
        id: potion.id,
        class: potion.class,
        children: [],
      })),
    };
  }),
});
