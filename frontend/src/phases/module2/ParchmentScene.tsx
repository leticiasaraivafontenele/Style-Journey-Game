import { useLayoutEffect, useRef } from 'react';
import { candleImage, parchmentImage, quillImage } from '../../assets';
import { messages } from '../../locale/pt-BR';
import { cn } from '../../utils/styles';
import type { TextBoard } from './board';

const CURSIVE_KEYWORD = /(^|,\s*)cursive(?=\s*(?:,|$))/i;
const CURSIVE_FONT = '"Dancing Script", cursive';

const PIXEL_SHADOW = 'drop-shadow-[0.8cqw_0.8cqw_0_rgb(60_25_10/0.45)]';

interface ParchmentSceneProps extends TextBoard {
  answer: string;
}

export default function ParchmentScene({ baseStyle, list: List, answer }: ParchmentSceneProps) {
  const textRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    if (!textRef.current) return;
    const { style } = textRef.current;
    style.cssText = `${baseStyle};${answer}`;
    style.fontFamily = style.fontFamily.replace(CURSIVE_KEYWORD, `$1${CURSIVE_FONT}`);
  }, [baseStyle, answer]);

  return (
    <div className="relative flex flex-1 items-center justify-center py-6 pl-[4.7vw]">
      <div className="@container relative mr-[min(18%,18vh)] aspect-78/90 w-[min(75%,74vh)]">
        <img src={parchmentImage} alt="" className={cn('absolute inset-0 h-full w-full', PIXEL_SHADOW)} />
        <img src={quillImage} alt="" className={cn('absolute top-[17%] -right-[24%] w-[25%]', PIXEL_SHADOW)} />
        <div className="absolute inset-x-[12%] inset-y-[16%] overflow-auto text-[3.2cqw] contain-paint [scrollbar-color:var(--color-amber-900)_transparent] [scrollbar-width:thin]">
          <div ref={textRef}>
            <h2 className="mb-[0.4em] text-[2.5em] leading-tight">{messages.phase.sampleTitle}</h2>
            {List ? (
              <List className="flex flex-col gap-[0.6em] pl-[2.5em] text-[1.4em] [list-style:inherit]">
                {messages.phase.sampleList.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </List>
            ) : (
              <p>{messages.phase.sampleText}</p>
            )}
          </div>
        </div>
      </div>
      <img
        src={candleImage}
        alt=""
        className="absolute top-0 right-0 w-[min(38vh,42%)] translate-x-[20%] -translate-y-[42%] drop-shadow-[0.6vh_0.6vh_0_rgb(60_25_10/0.45)]"
      />
    </div>
  );
}
