export type Link = { name: string; href: string; isPublic?: boolean; id: string };

export const signInPage = 'api/auth/signin';

export const landingPage = '';

export const initPage = 'init';

export const demoPage = '/demo';

export const demoSprintPage = `${demoPage}/sprint`;

export const boardPages: Link[] = [
  { name: 'Sprint actuel', href: 'sprint', id: 'tutorial-sprint-nav-link' },
  { name: 'Rapport des sprints', href: 'report', id: 'tutorial-report-nav-link' },
  { name: 'Programme de travail', href: 'schedules', id: 'tutorial-schedules-nav-link' },
  { name: 'Prédiction des sprints', href: 'prediction', id: 'tutorial-prediction-nav-link' },
  {
    name: 'Issues précédentes',
    href: 'previous-issues/page/1',
    id: 'tutorial-previous-issues-nav-link',
  },
];

export function getPageSegment(pathname: string) {
  const segments = pathname.split('/');
  return segments[2];
}

export function getUrl(pathname: string, href: string) {
  const segments = pathname.split('/');
  const boardId = segments[1];
  return `/${boardId}/${href}`;
}

export function getPageWithoutPagination(href: string): string {
  const [firstPart] = href.split('/');
  return firstPart;
}
