export const ROUTES = {
  home: '/',
  map: '/map',
  phase: '/phase/:moduleId/:phaseId',
} as const;

export const phasePath = (moduleId: number, phaseId: number): string => `/phase/${moduleId}/${phaseId}`;
