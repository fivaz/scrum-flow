import { getIssuesFromSprintWithTimeSpent } from '@/lib/issue/issue-time-spent.service';
import { ActiveSprint } from '@/lib/sprint.service';
import { Board } from '@/lib/board.service';
import IssueTable from '@/app/[boardId]/sprint/active-issue-table-list/active-issue-table/IssueTable';

interface CurrentIssueListProps {
  board: Board;
  sprint: ActiveSprint;
  accessToken: string;
  cloudId: string;
}

export default async function ActiveIssueTableList({
  board,
  sprint,
  accessToken,
  cloudId,
}: CurrentIssueListProps) {
  const issues = await getIssuesFromSprintWithTimeSpent(board, sprint, accessToken, cloudId);

  const toDoIssues = issues.filter((issue) => issue.fields.status.statusCategory.name === 'To Do');

  const doingIssues = issues.filter(
    (issue) => issue.fields.status.statusCategory.name === 'In Progress'
  );

  const doneIssues = issues.filter((issue) => issue.fields.status.statusCategory.name === 'Done');

  return (
    <div className="flex flex-col gap-6 mt-4">
      <IssueTable label="To Do" issues={toDoIssues}></IssueTable>
      <IssueTable label="Doing" issues={doingIssues}></IssueTable>
      <IssueTable label="Done" issues={doneIssues}></IssueTable>
    </div>
  );
}
