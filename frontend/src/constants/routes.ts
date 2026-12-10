export const ROUTES = {
  home: '/',
  map: '/map',
  module1Phase: '/phase/module1/:id',
} as const;

export const phasePath = (moduleId: number, phaseId: number): string =>
  `/phase/module${moduleId}/${phaseId}`;
