'use client';
import { IssueWithTimeSpent } from '@/lib/issue/issue.service';
import { getTimeByPoint } from '@/app/[boardId]/report/sprints-section/closed-sprint-panel/closed-sprint-header/closed-sprint-header-stats/service';
import { ReactNode } from 'react';
import { CheckCircleIcon } from '@heroicons/react/24/outline';
import { Tooltip } from 'react-tooltip';
import { ChevronUpIcon } from '@heroicons/react/20/solid';
import {
  ChevronDoubleDownIcon,
  ChevronDoubleUpIcon,
  ChevronDownIcon,
} from '@heroicons/react/24/solid';
import { formatMilliseconds } from '@/lib/formatters';
import { outlierTimeByPointExampleId, timeByPointExampleId } from '@/app/demo/report/steps';

function getAccuracyIcon(
  id: string,
  issueTimeByPoints: number,
  sprintTimeByPoints: number
): ReactNode {
  const difference = Math.abs(issueTimeByPoints - sprintTimeByPoints);
  const percentageDifference = (difference / ((issueTimeByPoints + sprintTimeByPoints) / 2)) * 100;

  if (percentageDifference < 20) {
    return (
      <>
        <CheckCircleIcon
          className="h-5 w-5 text-green-500"
          data-tooltip-id={`${id}`}
          data-tooltip-content="Estimation proche de la moyenne"
        />
        <Tooltip id={`${id}`} />
      </>
    );
  } else if (percentageDifference > 20 && percentageDifference <= 50) {
    if (issueTimeByPoints > sprintTimeByPoints) {
      return (
        <>
          <ChevronUpIcon
            className="h-5 w-5 text-yellow-500"
            data-tooltip-id={`${id}`}
            data-tooltip-content="Estimation supérieure à la moyenne"
          />
          <Tooltip id={`${id}`} />
        </>
      );
    } else {
      return (
        <>
          <ChevronDownIcon
            className="h-5 w-5 text-yellow-500"
            data-tooltip-id={`${id}`}
            data-tooltip-content="Estimation inférieure à la moyenne"
          />
          <Tooltip id={`${id}`} />
        </>
      );
    }
  } else {
    if (issueTimeByPoints > sprintTimeByPoints) {
      return (
        <>
          <ChevronDoubleUpIcon
            className="h-5 w-5 text-red-500"
            data-tooltip-id={`${id}`}
            data-tooltip-content="Estimation très supérieure à la moyenne"
          />
          <Tooltip id={`${id}`} />
        </>
      );
    } else {
      return (
        <>
          <ChevronDoubleDownIcon
            className="h-5 w-5 text-red-500"
            data-tooltip-id={`${id}`}
            data-tooltip-content="Estimation très inférieure à la moyenne"
          />
          <Tooltip id={`${id}`} />
        </>
      );
    }
  }
}

interface IssueTimeSpentByPointProps {
  issue: IssueWithTimeSpent;
  sprintTimeByPoint: number;
}

export default function IssueTimeSpentByPoint({
  issue,
  sprintTimeByPoint,
}: IssueTimeSpentByPointProps) {
  if (!issue.estimation) {
    return <span className="ms-4 text-red-500">non estimé</span>;
  }

  const issueTimeByPoint = getTimeByPoint(issue.timeSpent, issue.estimation);

  return (
    <div className={`${timeByPointExampleId} ms-4 flex gap-2 items-center`}>
      <span className={issue.key === 'SCRUM-6' ? outlierTimeByPointExampleId : undefined}>
        {getAccuracyIcon(issue.key, issueTimeByPoint, sprintTimeByPoint)}
      </span>
      {formatMilliseconds(issueTimeByPoint)}
    </div>
  );
}
