import { boardPages } from '@/components/layout/dashboard-layout-server/dashboard-layout-client/service';

export const currentSprintId = 'tutorial-current-sprint';
export const currentSprintIssues = 'tutorial-current-sprint-issues';
export const timeSpentExampleId = 'tutorial-time-spent-example';

export const steps = [
  {
    element: `#${currentSprintId}`,
    popover: {
      title: 'Sprint actuel',
      description: 'Dans cette page vous accompagnez le suivit du sprint actuel',
    },
  },
  {
    element: `#${currentSprintIssues}`,
    popover: {
      title: 'Issues',
      description: 'Vous avez les issues actuelle de votre sprint importé ici automatiquement',
    },
  },
  {
    element: `#${timeSpentExampleId}`,
    popover: {
      title: 'Temps passé',
      description: "Vous pouvez voir le temps que l'équipe a déjà passé sur chaque tâche du sprint",
    },
  },
  {
    element: `#${boardPages[1].id}`,
    popover: {
      title: 'Page rapport des sprints',
      description: 'Entrer ici pour continuer votre tour guidé',
    },
  },
];
