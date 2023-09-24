import { Board } from '@/lib/board.service';
import {
  addEstimationToIssuesWithChangeLog,
  getIssuesWithChangelog,
  getStatusHistory,
  Issue,
  IssueWithChangeLog,
  IssueWithTimeSpent,
} from '@/lib/issue/issue.service';
import { getSchedules } from '@/app/(dashboard)/schedules/calendar/schedule.service';
import { getInProgressStatuses } from '@/lib/project.service';
import { getTimeInProgress } from '@/lib/issue/issue-time-spent.service';
import { postBackEnd } from '@/lib/backend.service';
import { parseISO } from 'date-fns';
import { callApi, validateData } from '@/lib/jira.service';
import { z } from 'zod';

async function getIssuesWithTimeSpent(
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

export type SimpleIssue = {
  id: string;
  estimation: number | null;
  timeSpent: number;
  completedDate: string;
};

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

function simplifyIssue(issue: IssueWithTimeSpent): SimpleIssue | null {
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
    id: issue.id,
    estimation: issue.estimation,
    timeSpent: issue.timeSpent,
    completedDate: completedDate,
  };
}

function convertIssuesToSimpleIssues(issues: IssueWithTimeSpent[]): SimpleIssue[] {
  const simpleIssues: SimpleIssue[] = [];

  for (const issue of issues) {
    const simpleIssue = simplifyIssue(issue);
    if (simpleIssue) {
      simpleIssues.push(simpleIssue);
    }
  }

  return simpleIssues;
}

const PATH = '/api/issues/';
export async function sendIssues(board: Board, accessToken: string, cloudId: string) {
  const issues = await getIssuesWithTimeSpent(board, accessToken, cloudId);

  const simpleIssues = convertIssuesToSimpleIssues(issues);

  const response = await postBackEnd(PATH, simpleIssues, accessToken, cloudId);

  console.log(response);
}

function flattenIssues(issues: Issue[]): Pick<SimpleIssue, 'id' | 'estimation'>[] {
  return issues.map((issue) => {
    return {
      id: issue.id,
      estimation: issue.estimation,
      timeSpent: 0,
    };
  });
}

const SimpleIssueInSchema = z.object({
  id: z.string(),
  estimation: z.number(),
  timeSpent: z.number(),
});

export type SimpleIssueIn = z.infer<typeof SimpleIssueInSchema>;

function addPredictedTimeSpentToIssues(
  issues: IssueWithChangeLog[],
  simpleIssuesIn: SimpleIssueIn[]
): IssueWithTimeSpent[] {
  return issues.map((issue) => {
    const simpleIssueIn = simpleIssuesIn.find((simpleIssueIn) => simpleIssueIn.id === issue.id);
    return {
      ...issue,
      timeSpent: simpleIssueIn?.timeSpent || -1,
    };
  });
}

// TODO check later if tickets that are in a sprint that wasn't started are returned as belonging to the backlog
export async function getIssuesFromBacklogWithPrediction(
  boardId: number,
  accessToken: string,
  cloudId: string
): Promise<IssueWithTimeSpent[]> {
  const issues = await getIssuesFromBacklog(boardId, accessToken, cloudId);
  const flatIssues = flattenIssues(issues);

  console.log('flatIssues', flatIssues);

  const response = await postBackEnd(`${PATH}predict`, flatIssues, accessToken, cloudId);

  const simpleIssuesIn = validateData(z.array(SimpleIssueInSchema), response);

  return addPredictedTimeSpentToIssues(issues, simpleIssuesIn);
}

async function getIssuesFromBacklog(
  boardId: number,
  accessToken: string,
  cloudId: string
): Promise<IssueWithChangeLog[]> {
  const issues = await callApi(
    `/rest/agile/1.0/board/${boardId}/backlog`,
    {
      expand: 'changelog',
      jql: 'issuetype=Story',
    },
    accessToken,
    cloudId
  );

  return await addEstimationToIssuesWithChangeLog(boardId, issues, accessToken, cloudId);
}
