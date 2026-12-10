/** Position of each phase disc over the module map image, in phase order. */
const DISC_PATH: ReadonlyArray<{ top: string; left: string }> = [
  { top: '6.5%', left: '50%' },
  { top: '13%', left: '45%' },
  { top: '19.5%', left: '47%' },
  { top: '26%', left: '54%' },
  { top: '32.5%', left: '54%' },
  { top: '39%', left: '54%' },
  { top: '45.5%', left: '48%' },
  { top: '52%', left: '46%' },
  { top: '58.5%', left: '48%' },
  { top: '65%', left: '53%' },
  { top: '71.5%', left: '55%' },
  { top: '78%', left: '55%' },
  { top: '84.5%', left: '47%' },
  { top: '91%', left: '44%' },
  { top: '97.5%', left: '44%' },
];

export const getDiscPosition = (index: number) => DISC_PATH[index % DISC_PATH.length];
