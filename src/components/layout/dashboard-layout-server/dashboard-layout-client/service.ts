export type Link = { name: string; href: string; isPublic?: boolean };

export const signInPage = '/api/auth/signin';

export const landingPage = '';

export const initPage = 'init';

export const boardPages: Link[] = [
  { name: 'Sprint actuel', href: 'sprint' },
  { name: 'Rapport des sprints', href: 'report' },
  { name: 'Programme de travail', href: 'schedules' },
  { name: 'Prédiction des sprints', href: 'prediction' },
  { name: 'Issues précédentes', href: 'previous-issues' },
];

export function getPageSegment(pathname: string) {
  const segments = pathname.split('/');
  return segments.pop();
}
