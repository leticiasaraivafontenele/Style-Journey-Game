import type { BoardLayout, HighlightTone } from '../../../types/board';
import BoardShelf from './BoardShelf';

interface PhaseBoardProps {
  layout: BoardLayout;
  highlighted: ReadonlySet<number>;
  tone: HighlightTone;
}

export default function PhaseBoard({ layout, highlighted, tone }: PhaseBoardProps) {
  return (
    <div className="h-[65vh] mt-3 ml-20 flex flex-col justify-between w-[60%]">
      {layout.containers.map((shelf) => (
        <BoardShelf key={shelf.htmlIndex} shelf={shelf} highlighted={highlighted} tone={tone} />
      ))}
    </div>
  );
}
