import { pageTitleId } from '@/app/demo/lib/steps';
import { boardPages } from '@/components/layout/dashboard-layout-server/dashboard-layout-client/service';

export const addScheduleButtonId = 'tutorial-add-schedule';
export const memberItemId = 'tutorial-member-item';

export const steps = [
  {
    element: `#${pageTitleId}`,
    popover: {
      title:
        'Sur cette page, vous pouvez entrer le programme de travail des membres de votre équipe Scrum.',
      description:
        'Cette information sera utilisée pour définir le temps réellement passé sur chaque tâche, ainsi que la capacité de votre équipe pour les prochains sprints.',
    },
  },
  {
    element: `#${addScheduleButtonId}`,
    popover: {
      title: 'Ajouter un programme de travail',
      description: 'Vous pouvez ajouter un nouveau programme de travail ici.',
    },
  },
  {
    element: `.fc-event`,
    popover: {
      title: 'Programme de travail',
      description:
        "Votre programme de travail apparaîtra ici. Vous pouvez cliquer dessus pour l'éditer ou le supprimer.",
    },
  },
  {
    element: `.fc-dayGridMonth-button`,
    popover: {
      title: 'Mode de vue',
      description: 'Vous pouvez changer le mode de vue du calendrier.',
    },
  },
  {
    element: `#${memberItemId}`,
    popover: {
      title: 'Membre',
      description:
        'Vous pouvez décocher les autres membres de la liste pour mieux visualiser les programmes.',
    },
  },
  {
    element: `#${boardPages[4].id}`,
    popover: {
      title: 'Page Issues précédentes',
      description: 'Cliquez ici pour continuer votre tour guidé.',
    },
  },
];
