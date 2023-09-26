import { calculateAccuracy, getSumOfEstimations } from '@/app/(dashboard)/report/sprint-effort';
import { SprintBreakThrough } from '@/app/(dashboard)/report/sprints-section/service';
import {
  getSumOfTimeSpent,
  getTimeByStoryPoint,
} from '@/app/(dashboard)/report/sprints-section/closed-sprint-panel/closed-sprint-header/closed-sprint-header-stats/service';
import AccuracyIcon from '@/components/accuracy-icon';
import { formatMilliseconds } from '@/lib/formatters';

interface ClosedSprintHeaderStatsProps {
  sprint: SprintBreakThrough;
}

export default function ClosedSprintHeaderStats({ sprint }: ClosedSprintHeaderStatsProps) {
  const estimatedEffort = getSumOfEstimations(sprint.estimatedIssues);
  const actualEffort = getSumOfEstimations(sprint.actualIssues);
  const actualTimeSpent = getSumOfTimeSpent(sprint.actualIssues);

  if (sprint.id === 17) {
    console.log('actualTimeSpent', actualTimeSpent);
  }

  return (
    <div className="text-right text-sm text-gray-500">
      <div>
        Story points (réalisé / estimé) :{' '}
        <span className="font-bold">
          {actualEffort} / {estimatedEffort}
        </span>
      </div>
      <div className="flex items-center justify-end gap-2">
        <AccuracyIcon estimated={estimatedEffort} actual={actualEffort} id={sprint.id} />
        <span>précision : {calculateAccuracy(estimatedEffort, actualEffort)} %</span>
      </div>
      <div>
        Temps total de travail de l&apos;équipe :{' '}
        {formatMilliseconds(getSumOfTimeSpent(sprint.actualIssues))}
      </div>
      <div>
        temps par points : {getTimeByStoryPoint(actualTimeSpent, actualEffort, sprint.id === 17)}
      </div>
    </div>
  );
}
