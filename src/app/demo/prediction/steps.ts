import { pageTitleId } from '@/app/demo/lib/steps';

export const newSprintBoardId = 'tutorial-new-sprint-board';
export const issuePredictedTimeExampleId = 'tutorial-issue-predicted-time-example';
export const teamTimeId = 'tutorial-team-time';
export const teamItemCheckBoxExampleId = 'tutorial-team-item-check-box-example';
export const nextSprintEstimatedTimeId = 'tutorial-next-sprint-estimated-time';

export const steps = [
  {
    element: `#${pageTitleId}`,
    popover: {
      title: 'Dans cette page vous pouvez programmer votre prochain sprint avec équipe',
      description:
        'Vous pouvez vérifier si la quantité de charge de travail est correcte pour votre équipe et la durée du sprint',
    },
  },
  {
    element: `#${newSprintBoardId}`,
    popover: {
      title: 'Glissez-Déposez les tâches entre les colonnes Nouveau Sprint et Backlog',
    },
  },
  {
    element: `.${issuePredictedTimeExampleId}`,
    popover: {
      title:
        'Temps prévu indique le temps estimé que cette tâche va prendre en base de son estimation',
      description:
        "Cette prédiction est faite par le modèle de machine learning à l'aide des issues dans la page Issues précédentes",
    },
  },
  {
    element: `#${teamTimeId}`,
    popover: {
      title:
        'Vous pouvez voir le temps disponible que votre équipe possède durante la durée du sprint',
      description:
        'Ces informations vienne du Programme de travail des vos membres que vous avez saisit antérieurement',
    },
  },
  {
    element: `.${teamItemCheckBoxExampleId}`,
    popover: {
      title:
        "Vous pouvez décocher un membre de l'équipe pour retirer son temps de la somme du temps de l'équipe",
    },
  },
  {
    element: `#${nextSprintEstimatedTimeId}`,
    popover: {
      title:
        'Le temps nécessaire pour réaliser la somme des tâches ajoutées dans le prochain sprint se trouvera ici',
      description:
        "L'objectif est que le temps nécessaire pour terminer le sprint, ne soit pas supérieur ni trop inférieur au temps disponible des membres l'équipe",
    },
  },
  {
    popover: {
      description: `
      <img src='https://i.imgur.com/EAQhHu5.gif' style='height: 202.5px; width: 270px;' />
        <span style='font-size: 15px; display: block; margin-top: 10px; text-align: center;'>
          Bravo ! Vous avez fini le tour guidé.</br> 
          Connectez-vous pour commencer à utiliser Scrum Flow !
        </span>`,
    },
  },
];
