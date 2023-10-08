import { Board } from '@/lib/board.service';
import {
  getIssuesWithChangelog,
  getStatusHistory,
  IssueWithChangeLog,
  IssueWithTimeSpent,
} from '@/lib/issue/issue.service';
import { getSchedules } from '@/lib/schedule.service';
import { getInProgressStatuses } from '@/lib/project.service';
import { getTimeInProgress } from '@/lib/issue/issue-time-spent.service';
import { parseISO } from 'date-fns';
import { getBackEnd, postBackEnd } from '@/lib/backend.service';
import { z } from 'zod';
import { validateData } from '@/lib/jira.service';
import { Dispatch, SetStateAction } from 'react';
import { Session } from 'next-auth';
import { getAccessTokenClient } from '@/lib/account';
import { Pagination } from '@/lib/sprint.service';

export type DoneIssue = IssueWithTimeSpent & { completedDate: string; isUsed: boolean };

export async function getIssuesWithTimeSpent(
  board: Board,
  accessToken: string,
  cloudId: string,
  jql: string,
  pagination: Pagination
): Promise<{ issues: IssueWithTimeSpent[]; total: number }> {
  const { issues, total } = await getIssuesWithChangelog(
    board.id,
    accessToken,
    cloudId,
    jql,
    pagination
  );

  const schedules = await getSchedules(accessToken, cloudId);

  const inProgressColumns = await getInProgressStatuses(
    board.location.projectId,
    accessToken,
    cloudId
  );

  return {
    issues: issues.map((issue) => ({
      ...issue,
      timeSpent: getTimeInProgress(issue, schedules, inProgressColumns),
    })),
    total,
  };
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
    isUsed: false,
  };
}

function convertToDoneIssues(issues: IssueWithTimeSpent[]): DoneIssue[] {
  return issues
    .map((issue) => convertToDoneIssue(issue))
    .filter((issue): issue is DoneIssue => issue !== null);
}

const SavedIssueSchema = z.object({
  isUsed: z.boolean(),
  id: z.string(),
  estimation: z.number(),
  timeSpent: z.number(),
  completedDate: z.string(),
});

export type SavedIssue = z.infer<typeof SavedIssueSchema>;

const PATH = '/api/issues/';

async function getSavedIssues(
  doneIssues: DoneIssue[],
  accessToken: string,
  cloudId: string
): Promise<SavedIssue[]> {
  console.log({ issues: JSON.stringify(doneIssues.map((i) => i.id)) });

  const response = await getBackEnd(PATH, accessToken, cloudId, {
    issuesIn: JSON.stringify(doneIssues.map((i) => i.id)),
  });

  return validateData(z.array(SavedIssueSchema), response);
}

export async function getPreviousIssues(
  board: Board,
  accessToken: string,
  cloudId: string,
  pagination: Pagination
): Promise<{ issues: DoneIssue[]; total: number }> {
  const { issues, total } = await getIssuesWithTimeSpent(
    board,
    accessToken,
    cloudId,
    'AND status=Done ORDER BY resolutiondate DESC',
    pagination
  );

  const doneIssues = convertToDoneIssues(issues);

  const savedIssues = await getSavedIssues(doneIssues, accessToken, cloudId);

  const doneIssuesWithUsed = doneIssues.map((doneIssue) => {
    const issue = savedIssues.find((savedIssue) => doneIssue.id === savedIssue.id);
    return {
      ...doneIssue,
      isUsed: issue?.isUsed || false,
    };
  });

  return {
    issues: doneIssuesWithUsed.sort(
      (a, b) => parseISO(b.completedDate).valueOf() - parseISO(a.completedDate).valueOf()
    ),
    total,
  };
}

export type SimpleIssue = {
  id: string;
  estimation: number | null;
  timeSpent: number;
  completedDate: string;
  isUsed: boolean;
};

function simplifyIssues(issue: DoneIssue[]): SimpleIssue[] {
  return issue.map((issue) => {
    return {
      id: issue.id,
      estimation: issue.estimation,
      timeSpent: issue.timeSpent,
      completedDate: issue.completedDate,
      isUsed: issue.isUsed,
    };
  });
}

export async function saveIssues(
  issues: DoneIssue[],
  session: Session,
  cloudId: string,
  setLoading: Dispatch<SetStateAction<boolean>>
): Promise<void> {
  setLoading(true);

  const accessToken = await getAccessTokenClient(session);
  if (!accessToken) {
    return;
  }

  const simpleIssues = simplifyIssues(issues);

  await postBackEnd(PATH, simpleIssues, accessToken, cloudId);

  setLoading(false);
}
