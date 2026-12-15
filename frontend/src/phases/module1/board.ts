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
  attrs?: Record<string, string>;
}

export interface Potion extends HtmlAttrs {
  sprite: PotionSprite;
}

export interface Box extends HtmlAttrs {
  items: Potion[];
}

export type ShelfItem = Potion | Box;

export interface Furniture extends HtmlAttrs {
  items: ShelfItem[];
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
export const BOX_TAG = 'caixa';

export const isBox = (item: ShelfItem): item is Box => 'items' in item;

export const childKey = (parentKey: string, index: number): string => `${parentKey}.${index}`;

const htmlAttrs = ({ id, class: className, attrs }: HtmlAttrs) => ({ id, class: className, attrs });

const potionNode = (potion: Potion, key: string): HtmlNode => ({
  key,
  tag: POTION_TAG,
  ...htmlAttrs(potion),
  children: [],
});

const itemNode = (item: ShelfItem, key: string): HtmlNode =>
  isBox(item)
    ? {
        key,
        tag: BOX_TAG,
        ...htmlAttrs(item),
        children: item.items.map((potion, index) => potionNode(potion, childKey(key, index))),
      }
    : potionNode(item, key);

export const potionBoardToTree = (board: PotionBoard): HtmlNode => ({
  key: 'room',
  tag: ROOM_TAG,
  children: FURNITURE_SLOTS.map((slot) => ({
    key: slot,
    tag: FURNITURE_TAG[slot],
    ...htmlAttrs(board[slot]),
    children: board[slot].items.map((item, index) => itemNode(item, childKey(slot, index))),
  })),
});
