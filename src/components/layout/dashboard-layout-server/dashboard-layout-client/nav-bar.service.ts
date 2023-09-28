export type Link = { name: string; href: string; isPublic?: boolean };

export const navigation: Link[] = [
  { name: 'Accueil', href: '/', isPublic: true },
  { name: 'Sprint actuel', href: '/sprint' },
  { name: 'Rapport des sprints', href: '/report' },
  { name: 'Programme de travail', href: '/schedules' },
  { name: 'Prédiction des sprints', href: '/prediction' },
  { name: 'Issues précédentes', href: '/previous-issues' },
];

export function getPrivateLinks(): Link[] {
  return navigation.filter((path) => !path.isPublic);
}
