import { SprintBreakThrough } from '@/app/[boardId]/report/sprints-section/service';
import { formatTimeSpent } from '@/lib/formatters';
import EstimatedIcon from '@/app/[boardId]/report/sprints-section/closed-sprint-panel/closed-issue-table/closed-issue-table-body/estimated-icon/EstimatedIcon';
import ActualIcon from '@/app/[boardId]/report/sprints-section/closed-sprint-panel/closed-issue-table/closed-issue-table-body/actual-icon/ActualIcon';
import {
  getSumOfTimeSpent,
  getTimeByPoint,
} from '@/app/[boardId]/report/sprints-section/closed-sprint-panel/closed-sprint-header/closed-sprint-header-stats/service';
import IssueTimeSpentByPoint from '@/app/[boardId]/report/sprints-section/closed-sprint-panel/closed-issue-table/closed-issue-table-body/issue-time-spent-by-point/IssueTimeSpentByPoint';
import { getSumOfEstimations } from '@/app/[boardId]/report/sprint-effort';
import { actualIconUncompletedExampleId } from '@/app/demo/report/steps';
import classNames from 'classnames';

export type IssueBreakThrough = SprintBreakThrough['actualIssues'][number] & {
  isEstimated: boolean;
  isActual: boolean;
};

function mixIssues(
  estimatedIssues: SprintBreakThrough['estimatedIssues'],
  actualIssues: SprintBreakThrough['actualIssues']
): IssueBreakThrough[] {
  const map = new Map<string, IssueBreakThrough>();

  estimatedIssues.forEach((obj) => {
    map.set(obj.id, { ...obj, isEstimated: true, isActual: false });
  });

  actualIssues.forEach((obj) => {
    if (map.has(obj.id)) {
      const element = map.get(obj.id);
      if (element) {
        element.isActual = true;
      }
    } else {
      map.set(obj.id, { ...obj, isEstimated: false, isActual: true });
    }
  });

  return Array.from(map.values());
}

interface ClosedIssueTableBodyProps {
  sprint: SprintBreakThrough;
}

export default function ClosedIssueTableBody({ sprint }: ClosedIssueTableBodyProps) {
  const issues = mixIssues(sprint.estimatedIssues, sprint.actualIssues);
  const actualEffort = getSumOfEstimations(sprint.actualIssues);
  const actualTimeSpent = getSumOfTimeSpent(sprint.actualIssues);
  const sprintTimeByPoint = getTimeByPoint(actualTimeSpent, actualEffort);

  return (
    <tbody className="bg-white divide-y divide-gray-200">
      {issues.map((issue) => (
        <tr key={issue.id}>
          <td className="w-[5%] ps-3 pe-2 py-3 whitespace-nowrap text-sm text-gray-500 text-center">
            <EstimatedIcon issue={issue} />
          </td>
          <td
            className={classNames(
              { [actualIconUncompletedExampleId]: !issue.isActual },
              'w-[5%] ps-2 pe-3 py-3 whitespace-nowrap text-sm text-gray-500 text-center'
            )}>
            <ActualIcon issue={issue} />
          </td>
          <td className="w-[45%] max-w-0 px-3 py-3 whitespace-nowrap text-sm font-medium text-gray-900 capitalize truncate">
            {issue.key} - {issue.fields.summary}
          </td>
          <td className="w-[15%] px-3 py-3 whitespace-nowrap text-sm text-gray-500 text-center">
            {issue.estimation || <span className={'text-red-500'}>non estimé</span>}
          </td>
          <td className="w-[15%] px-3 py-3 whitespace-nowrap text-sm text-gray-500 text-center">
            {formatTimeSpent(issue.timeSpent)}
          </td>
          <td className="w-[15%] px-3 py-3 whitespace-nowrap text-sm text-gray-500 text-left">
            <IssueTimeSpentByPoint issue={issue} sprintTimeByPoint={sprintTimeByPoint} />
          </td>
        </tr>
      ))}
    </tbody>
  );
}
