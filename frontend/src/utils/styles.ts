import type { CSSProperties } from 'react';

/** Inline style for an image that covers its element as background. */
export const bgImage = (url: string): CSSProperties => ({
  backgroundImage: `url(${url})`,
  backgroundSize: 'cover',
  backgroundPosition: 'center',
});

/** Joins class names, skipping falsy values. */
export const cn = (...classes: Array<string | false | null | undefined>): string =>
  classes.filter(Boolean).join(' ');
