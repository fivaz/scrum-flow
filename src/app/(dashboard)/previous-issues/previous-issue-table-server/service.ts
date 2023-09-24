import { Board } from '@/lib/board.service';
import {
  getIssuesWithChangelog,
  getStatusHistory,
  IssueWithChangeLog,
  IssueWithTimeSpent,
} from '@/lib/issue/issue.service';
import { getSchedules } from '@/app/(dashboard)/schedules/calendar/schedule.service';
import { getInProgressStatuses } from '@/lib/project.service';
import { getTimeInProgress } from '@/lib/issue/issue-time-spent.service';
import { parseISO } from 'date-fns';

export type DoneIssue = IssueWithTimeSpent & { completedDate: string };

const PATH = '/api/issues/';
// const response = await postBackEnd(PATH, simpleIssues, accessToken, cloudId);

export async function getIssuesWithTimeSpent(
  board: Board,
  accessToken: string,
  cloudId: string
): Promise<IssueWithTimeSpent[]> {
  const issues = await getIssuesWithChangelog(board.id, accessToken, cloudId);

  const schedules = await getSchedules(accessToken, cloudId);

  const inProgressColumns = await getInProgressStatuses(
    board.location.projectId,
    accessToken,
    cloudId
  );

  return issues.map((issue) => ({
    ...issue,
    timeSpent: getTimeInProgress(issue, schedules, inProgressColumns),
  }));
}

function getCompletedDate(issue: IssueWithChangeLog): string | null {
  const statusHistory = getStatusHistory(issue.changelog.histories);

  const historiesDesc = statusHistory.sort(
    (a, b) => parseISO(b.created).valueOf() - parseISO(a.created).valueOf()
  );

  for (const history of historiesDesc) {
    for (const item of history.items) {
      if (item.toString === 'Done') {
        return history.created;
      }
    }
  }
  console.log(`the issue ${issue.key} is Done but doesn't have a changelog being moved to Done`);
  return null;
}

function convertToDoneIssue(issue: IssueWithTimeSpent): DoneIssue | null {
  if (issue.fields.status.statusCategory.name !== 'Done') {
    return null;
  }
  if (!issue.estimation) {
    return null;
  }

  const completedDate = getCompletedDate(issue);
  if (!completedDate) {
    return null;
  }

  return {
    ...issue,
    completedDate: completedDate,
  };
}

function convertToDoneIssues(issues: IssueWithTimeSpent[]): DoneIssue[] {
  return issues
    .map((issue) => convertToDoneIssue(issue))
    .filter((issue): issue is DoneIssue => issue !== null);
}

export async function getPreviousIssues(board: Board, accessToken: string, cloudId: string) {
  const issues = await getIssuesWithTimeSpent(board, accessToken, cloudId);

  return convertToDoneIssues(issues);
}
