'use client';
import classNames from 'classnames';
import { CheckIcon } from '@heroicons/react/24/solid';
import { Tooltip } from 'react-tooltip';
import { IssueBreakThrough } from '@/app/[boardId]/report/sprints-section/closed-sprint-panel/closed-issue-table/closed-issue-table-body/ClosedIssueTableBody';

interface ActualIconProps {
  issue: IssueBreakThrough;
}

export default function ActualIcon({ issue }: ActualIconProps) {
  return (
    <>
      <div
        data-tooltip-id={`${issue.id}`}
        data-tooltip-content={issue.isActual ? 'Issue completée' : 'Issue non completée'}
        className={classNames(
          issue.isActual ? 'bg-indigo-500' : 'bg-gray-500',
          'h-8 w-8 rounded-full flex items-center justify-center ring-8 ring-white'
        )}>
        <CheckIcon className="text-white h-5 w-5" />
      </div>
      <Tooltip id={`${issue.id}`} />
    </>
  );
}
