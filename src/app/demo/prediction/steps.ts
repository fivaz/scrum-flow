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
      title: 'Sur cette page, vous pouvez planifier votre prochain sprint avec votre équipe.',
      description:
        'Vous pouvez vérifier si la charge de travail est adaptée à votre équipe et à la durée du sprint.',
    },
  },
  {
    element: `#${newSprintBoardId}`,
    popover: {
      title: 'Glissez-déposez les tâches entre les colonnes Nouveau Sprint et Backlog.',
    },
  },
  {
    element: `.${issuePredictedTimeExampleId}`,
    popover: {
      title:
        "Le Temps prévu indique l'estimation du temps que cette tâche va prendre en fonction de son estimation.",
      description:
        'Cette prédiction est générée par un modèle de machine learning en utilisant les issues de la page Issues précédentes.',
    },
  },
  {
    element: `#${teamTimeId}`,
    popover: {
      title:
        'Vous pouvez voir le temps disponible que votre équipe possède pendant la durée du sprint.',
      description:
        'Ces informations proviennent du programme de travail de vos membres que vous avez saisi précédemment.',
    },
  },
  {
    element: `.${teamItemCheckBoxExampleId}`,
    popover: {
      title:
        "Vous pouvez décocher un membre de l'équipe pour retirer son temps de la somme du temps de l'équipe.",
    },
  },
  {
    element: `#${nextSprintEstimatedTimeId}`,
    popover: {
      title:
        'Le temps nécessaire pour réaliser la somme des tâches ajoutées dans le prochain sprint se trouve ici.',
      description:
        "L'objectif est que le temps nécessaire pour terminer le sprint ne soit ni trop long ni trop court par rapport au temps disponible de l'équipe.",
    },
  },
  {
    popover: {
      description: `
      <img src='https://i.imgur.com/EAQhHu5.gif' style='height: 202.5px; width: 270px;' />
        <span style='font-size: 15px; display: block; margin-top: 10px; text-align: center;'>
          Bravo ! Vous avez terminé le tour guidé.</br> 
          Connectez-vous pour commencer à utiliser Scrum Flow !
        </span>`,
    },
  },
];
