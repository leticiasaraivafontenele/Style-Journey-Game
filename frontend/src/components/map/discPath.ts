const PATH_POINTS: ReadonlyArray<readonly [number, number]> = [
  [6.5, 44],
  [13, 45],
  [19.5, 47],
  [26, 54],
  [32.5, 54],
  [39, 54],
  [45.5, 48],
  [52, 46],
  [58.5, 48],
  [65, 53],
  [71.5, 55],
  [78, 55],
  [84.5, 47],
  [91, 44],
  [97.5, 44],
];

const FIRST_TOP = PATH_POINTS[0][0];
const LAST_TOP = PATH_POINTS[PATH_POINTS.length - 1][0];

const leftAt = (top: number) => {
  const nextIndex = PATH_POINTS.findIndex(([pointTop]) => pointTop >= top);
  if (nextIndex <= 0) return PATH_POINTS[0][1];
  const [topA, leftA] = PATH_POINTS[nextIndex - 1];
  const [topB, leftB] = PATH_POINTS[nextIndex];
  return leftA + ((top - topA) / (topB - topA)) * (leftB - leftA);
};

export const getDiscPosition = (index: number, total: number) => {
  const progress = total > 1 ? index / (total - 1) : 0.5;
  const top = FIRST_TOP + progress * (LAST_TOP - FIRST_TOP);
  return { top: `${top}%`, left: `${leftAt(top)}%` };
};
