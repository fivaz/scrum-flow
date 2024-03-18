import { boardPages } from '@/components/layout/dashboard-layout-server/dashboard-layout-client/service';
import { pageTitleId } from '@/app/demo/lib/steps';

export const issueExampleId = 'tutorial-issue-example';
export const issueTimeSpentExampleId = 'tutorial-issue-time-spent-example';
export const isUsedCheckboxIssueExampleId = 'tutorial-is-used-checkbox-issue-example';
export const issueDateExampleId = 'tutorial-issue-date-example';
export const isUnusedCheckboxIssueExampleId = 'tutorial-is-unused-checkbox-issue-example';
export const reevaluatePredictionButtonId = 'tutorial-reevaluate-prediction-button';

export const steps = [
  {
    element: `#${pageTitleId}`,
    popover: {
      title:
        'Sur cette page vous pouvez voir vos anciennes tâches et le temps passé pour les terminer',
      description:
        'Vos tâches réalisées seront utilisées pour entraîner un modèle de Machine Learning pour prédire le temps de vos tâches futurs',
    },
  },
  {
    element: `.${issueExampleId}`,
    popover: {
      title: 'Informations sur chaque tâche',
    },
  },
  {
    element: `.${issueTimeSpentExampleId}`,
    popover: {
      title: 'Temps nécessaire pour terminer la tâche',
    },
  },
  {
    element: `.${isUsedCheckboxIssueExampleId}`,
    popover: {
      title: 'La case indique si la tâche est utilisée pour entraîner le modèle',
      description:
        "L'équipe a le contrôle total sur les tâches qui seront utilisées dans le modèle",
    },
  },
  {
    element: `.${isUnusedCheckboxIssueExampleId}`,
    popover: {
      title:
        "Cela permet d'éviter que des cas très particuliers aient un impacte sur l'estimation moyenne de l'équipe",
    },
  },
  {
    element: `.${issueDateExampleId}`,
    popover: {
      title: 'La date de réalisation de la tâche impacte dans son poids pour le môdele',
      description: 'Les anciennes tâches sont moins importantes par rapport aux nouvelles tâches',
    },
  },
  {
    element: `.${reevaluatePredictionButtonId}`,
    popover: {
      title: 'Réévaluer les précisions',
      description:
        "Pour mettre à jour le modèle après avoir changé la liste, il suffit d'appuyer ici",
    },
  },
  {
    element: `#${boardPages[3].id}`,
    popover: {
      title: 'Prédiction des sprints',
      description: 'Cliquez ici pour continuer votre tour guidé',
    },
  },
];
