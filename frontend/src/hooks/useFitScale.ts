import { useLayoutEffect, useRef } from 'react';

const BASE_WIDTH = 1920;
const BASE_HEIGHT = 950;
const MIN_SCALE = 0.3;
const SEARCH_STEPS = 10;

const getMaxScale = (): number =>
  Math.max(1, Math.min(window.innerWidth / BASE_WIDTH, window.innerHeight / BASE_HEIGHT));

export const useFitScale = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const measureRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const container = containerRef.current;
    const measure = measureRef.current;
    const content = contentRef.current;
    if (!container || !measure || !content) return;

    const fits = (scale: number): boolean => {
      content.style.zoom = String(scale);
      return measure.offsetHeight <= container.clientHeight;
    };

    const fit = () => {
      let high = getMaxScale();
      if (fits(high)) return;

      let low = MIN_SCALE;
      for (let step = 0; step < SEARCH_STEPS; step += 1) {
        const middle = (low + high) / 2;
        if (fits(middle)) low = middle;
        else high = middle;
      }
      content.style.zoom = String(low);
    };

    fit();
    const observer = new ResizeObserver(fit);
    observer.observe(container);
    observer.observe(measure);
    return () => observer.disconnect();
  }, []);

  return { containerRef, measureRef, contentRef };
};
