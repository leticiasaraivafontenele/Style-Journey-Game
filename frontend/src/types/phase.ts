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

/** A phase whose answer is a CSS selector evaluated against a fantasy-HTML board. */
export interface SelectorPhase extends Phase {
  /**
   * HTML structure of the board using fantasy tags, with /n and /tab tokens.
   *
   * Serves two purposes:
   *  1. Displayed to the user as a code reference (read-only terminal).
   *  2. Evaluated via querySelectorAll to verify CSS selectors — both the
   *     solution and the user's input are run against this DOM, and the
   *     resulting element sets are compared. Any semantically equivalent
   *     selector is therefore accepted.
   */
  html: string;
  /** CSS selector that identifies the container/shelf elements in the board (e.g. 'prateleira, mesa'). */
  containerSelector: string;
  /** Tag name of the individual item elements inside each container (e.g. 'poção'). */
  itemTag: string;
}

export interface GameModule {
  id: number;
  title: string;
  image: string;
  phases: Phase[];
}
