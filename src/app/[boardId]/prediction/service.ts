import { Board } from '@/lib/board.service';
import {
  addEstimationToIssuesWithChangeLog,
  getIssuesFromSprintWithChangelog,
  Issue,
  IssueWithChangeLog,
  IssueWithTimeSpent,
} from '@/lib/issue/issue.service';
import { getApi, validateData } from '@/lib/jira.service';
import { postBackEnd } from '@/lib/backend.service';
import { z } from 'zod';
import { getFutureSprint, Sprint } from '@/lib/sprint.service';

export async function getIssuesFromBacklog(
  boardId: Board['id'],
  accessToken: string,
  cloudId: string
): Promise<{ issues: IssueWithChangeLog[]; total: number }> {
  const issues = await getApi(
    `/rest/agile/1.0/board/${boardId}/backlog`,
    {
      expand: 'changelog',
      jql: 'issuetype=Story OR issuetype=Task',
    },
    accessToken,
    cloudId
  );

  return addEstimationToIssuesWithChangeLog(boardId, issues, accessToken, cloudId);
}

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

const SimpleIssueInSchema = z.object({
  id: z.string(),
  estimation: z.number().nullable(),
  timeSpent: z.number(),
});

export type SimpleIssueIn = z.infer<typeof SimpleIssueInSchema>;

function simplifyInIssues(issues: Issue[]): SimpleIssueIn[] {
  return issues.map((issue) => ({
    id: issue.id,
    estimation: issue.estimation,
    timeSpent: 0,
  }));
}

const PATH = '/api/issues/';

export async function fetchPrediction(
  issues: IssueWithChangeLog[],
  accessToken: string,
  cloudId: string
): Promise<SimpleIssueIn[]> {
  const flatIssues = simplifyInIssues(issues);

  const response = await postBackEnd(`${PATH}predict`, flatIssues, accessToken, cloudId);

  return validateData(z.array(SimpleIssueInSchema), response);
}

export async function getIssuesWithPrediction(
  boardId: Board['id'],
  sprintId: Sprint['id'],
  accessToken: string,
  cloudId: string
): Promise<IssueWithTimeSpent[][]> {
  const [{ issues: backlogIssues }, futureSprintIssues] = await Promise.all([
    getIssuesFromBacklog(boardId, accessToken, cloudId),
    getIssuesFromSprintWithChangelog(boardId, sprintId, accessToken, cloudId),
  ]);

  const issues = [...backlogIssues, ...futureSprintIssues];

  if (issues.length === 0) {
    return [[], []];
  }

  const simpleIssuesIn = await fetchPrediction(issues, accessToken, cloudId);

  const backlogIssuesWithPrediction = addPredictedTimeSpentToIssues(backlogIssues, simpleIssuesIn);
  const futureSprintIssuesWithPrediction = addPredictedTimeSpentToIssues(
    futureSprintIssues,
    simpleIssuesIn
  );

  return [backlogIssuesWithPrediction, futureSprintIssuesWithPrediction];
}

export async function getFutureSprintAndIssues(
  boardId: Board['id'],
  accessToken: string,
  cloudId: string
) {
  const sprint = await getFutureSprint(boardId, accessToken, cloudId);

  const [backlogIssues, futureSprintIssues] = await getIssuesWithPrediction(
    boardId,
    sprint.id,
    accessToken,
    cloudId
  );

  return {
    sprint,
    backlogIssues,
    futureSprintIssues,
  };
}
