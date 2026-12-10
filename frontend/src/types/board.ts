export type ItemCode = 'r' | 'b' | 'g' | 'ri' | 'bi' | 'gi';

export type HighlightTone = 'blue' | 'green' | 'red';

export interface BoardItem {
  htmlIndex: number;
  itemCode: ItemCode;
}

export interface BoardContainer {
  htmlIndex: number;
  tag: string;
  items: BoardItem[];
}

export interface BoardLayout {
  containers: BoardContainer[];
}
