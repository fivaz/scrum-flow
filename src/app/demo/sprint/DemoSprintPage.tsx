'use client';
import { useEffect } from 'react';
import { driver } from 'driver.js';
import { currentSprintIssues, steps } from './steps';
import SprintPanel from '@/app/[boardId]/sprint/active-issue-table-list/sprint-panel/SprintPanel';
import IssueTable from '@/app/[boardId]/sprint/active-issue-table-list/active-issue-table/IssueTable';
import { ActiveSprint } from '@/lib/sprint.service';
import { IssueWithTimeSpent } from '@/lib/issue/issue.service';

type SlimIssueList = Array<
  Pick<IssueWithTimeSpent, 'id' | 'key' | 'estimation' | 'timeSpent'> & {
    fields: Pick<IssueWithTimeSpent['fields'], 'summary'>;
  }
>;

interface DemoCalendarProps {
  sprint: Pick<ActiveSprint, 'name' | 'startDate' | 'endDate'>;
  toDoIssues: SlimIssueList;
  doingIssues: SlimIssueList;
  doneIssues: SlimIssueList;
}

export default function DemoSprintPage({
  sprint,
  toDoIssues,
  doingIssues,
  doneIssues,
}: DemoCalendarProps) {
  useEffect(() => {
    driver({
      showProgress: true,
      steps,
    }).drive();
  }, []);

  return (
    <>
      <SprintPanel sprint={sprint} />
      <div id={currentSprintIssues} className="flex flex-col gap-6 mt-4">
        <IssueTable label="To Do" issues={toDoIssues}></IssueTable>
        <IssueTable label="Doing" issues={doingIssues}></IssueTable>
        <IssueTable label="Done" issues={doneIssues}></IssueTable>
      </div>
    </>
  );
}
