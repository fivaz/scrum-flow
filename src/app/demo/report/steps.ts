import { boardPages } from '@/components/layout/dashboard-layout-server/dashboard-layout-client/service';
import { pageTitleId } from '@/app/demo/lib/steps';

export const sprintChartId = 'tutorial-sprint-chart';
export const sprintHeaderExampleId = 'tutorial-sprint-header-example';
export const timeByPointExampleId = 'tutorial-time-by-point-example';
export const outlierTimeByPointExampleId = 'tutorial-outlier-time-by-point-example';
export const actualIconUncompletedExampleId = 'tutorial-actual-icon-uncompleted-example';

export const steps = [
  {
    element: `#${pageTitleId}`,
    popover: {
      title:
        'Dans cette page vous pouvez analyser les anciens sprints de votre équipe et trouver des tendences',
    },
  },
  {
    element: `#${sprintChartId}`,
    popover: {
      title: "Graphique d'évolution des estimations",
      description:
        "Ici vous pouvez observer l'exactitude des estimations des votre équipe durante les sprints précedents",
    },
  },
  {
    element: `.${sprintHeaderExampleId}`,
    popover: {
      title: 'Overview du sprint',
      description: 'Les informations plus pertinente de la qualité du sprint sont ici',
    },
  },
  {
    element: `.${timeByPointExampleId}`,
    popover: {
      title: 'Temps par story points',
      description:
        'Vous pouvez voir le correspondant en temps pour chaque story point donné à cette tâche et si cela est proche de la moyenne du sprint',
    },
  },
  {
    element: `.${outlierTimeByPointExampleId}`,
    popover: {
      title: 'Détecter des valeurs aberrantes',
      description:
        'Grâce à un support visuel, vous pouvez aisément identifier quelles estimations ont été supérieures ou inférieures à la moyenne',
    },
  },
  {
    element: `.${actualIconUncompletedExampleId}`,
    popover: {
      title: 'Identifier les tâches non-terminées',
    },
  },
  {
    element: `#${boardPages[2].id}`,
    popover: {
      title: 'Programme de travail',
      description: 'Entrer ici pour continuer votre tour guidé',
    },
  },
];
