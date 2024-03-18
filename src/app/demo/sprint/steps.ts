import { boardPages } from '@/components/layout/dashboard-layout-server/dashboard-layout-client/service';

export const currentSprintId = 'tutorial-current-sprint';
export const currentSprintIssues = 'tutorial-current-sprint-issues';
export const timeSpentExampleId = 'tutorial-time-spent-example';

export const steps = [
  {
    element: `#${currentSprintId}`,
    popover: {
      title: 'Sprint actuel',
      description: 'Sur cette page, vous suivez le sprint en cours.',
    },
  },
  {
    element: `#${currentSprintIssues}`,
    popover: {
      title: 'Issues',
      description:
        'Vous trouverez ici les issues actuelles de votre sprint importées automatiquement.',
    },
  },
  {
    element: `#${timeSpentExampleId}`,
    popover: {
      title: 'Temps passé',
      description: "Vous pouvez voir le temps déjà passé par l'équipe sur chaque tâche du sprint.",
    },
  },
  {
    element: `#${boardPages[1].id}`,
    popover: {
      title: 'Page rapport des sprints',
      description: 'Cliquez ici pour continuer votre tour guidé.',
    },
  },
];
