import { calculateAccuracy, getSumOfEstimations } from '@/app/[boardId]/report/sprint-effort';
import { SprintBreakThrough } from '@/app/[boardId]/report/sprints-section/service';
import {
  getSumOfTimeSpent,
  getTimeByPointFormatted,
} from '@/app/[boardId]/report/sprints-section/closed-sprint-panel/closed-sprint-header/closed-sprint-header-stats/service';
import SprintAccuracyIcon from './sprint-accuracy-icon/SprintAccuracyIcon';
import { formatMilliseconds } from '@/lib/formatters';
import { sprintHeaderExampleId } from '@/app/demo/report/steps';

interface ClosedSprintHeaderStatsProps {
  sprint: SprintBreakThrough;
}

export default function ClosedSprintHeaderStats({ sprint }: ClosedSprintHeaderStatsProps) {
  const estimatedEffort = getSumOfEstimations(sprint.estimatedIssues);
  const actualEffort = getSumOfEstimations(sprint.actualIssues);
  const actualTimeSpent = getSumOfTimeSpent(sprint.actualIssues);

  return (
    <div className={`${sprintHeaderExampleId} text-right text-sm text-gray-500`}>
      <div>
        Story points (réalisé / estimé) :{' '}
        <span className="font-bold">
          {actualEffort} / {estimatedEffort}
        </span>
      </div>
      <div className="flex items-center justify-end gap-2">
        <SprintAccuracyIcon estimated={estimatedEffort} actual={actualEffort} id={sprint.id} />
        <span>exactitude : {calculateAccuracy(estimatedEffort, actualEffort)} %</span>
      </div>
      <div>
        Temps total de travail de l&apos;équipe :{' '}
        {formatMilliseconds(getSumOfTimeSpent(sprint.actualIssues))}
      </div>

      <div>temps par points : {getTimeByPointFormatted(actualTimeSpent, actualEffort)}</div>
    </div>
  );
}
