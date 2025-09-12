'use client';
import classNames from 'classnames';
import { CalendarIcon } from '@heroicons/react/24/outline';
import { Tooltip } from 'react-tooltip';
import { IssueBreakThrough } from '@/app/[boardId]/report/sprints-section/closed-sprint-panel/closed-issue-table/closed-issue-table-body/ClosedIssueTableBody';

interface EstimatedIconProps {
  issue: IssueBreakThrough;
}

export default function EstimatedIcon({ issue }: EstimatedIconProps) {
  return (
    <>
      <div
        data-tooltip-id={`${issue.id}`}
        data-tooltip-content={issue.isEstimated ? 'Issue planifiée' : 'Issue non planifiée'}
        className={classNames(
          issue.isEstimated ? 'bg-indigo-500' : 'bg-gray-500',
          'h-8 w-8 rounded-full flex items-center justify-center ring-8 ring-white'
        )}>
        <CalendarIcon className="text-white h-5 w-5" />
      </div>
      <Tooltip id={`${issue.id}`} />
    </>
  );
}
