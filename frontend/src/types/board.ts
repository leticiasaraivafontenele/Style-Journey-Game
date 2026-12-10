/** Visual item codes used to map board elements to potion images. */
export type ItemCode = 'r' | 'b' | 'g' | 'ri' | 'bi' | 'gi';

/** Ring color applied to highlighted board elements. */
export type HighlightTone = 'blue' | 'green' | 'red';

export interface BoardItem {
  /** Position of this element within querySelectorAll('*') on the phase HTML */
  htmlIndex: number;
  itemCode: ItemCode;
}

export interface BoardContainer {
  /** Position of this container element within querySelectorAll('*') */
  htmlIndex: number;
  tag: string;
  items: BoardItem[];
}

export interface BoardLayout {
  /** One entry per container found in the phase HTML, in document order */
  containers: BoardContainer[];
}
