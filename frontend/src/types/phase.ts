export interface Phase {
  id: number;
  name: string;
  property: string;
  description: string;
  instructions: string;
  before?: string;
  after?: string;
  solution: string;
}

export interface SelectorPhase extends Phase {
  html: string;
  containerSelector: string;
  itemTag: string;
}

export interface GameModule {
  id: number;
  title: string;
  image: string;
  phases: Phase[];
}
