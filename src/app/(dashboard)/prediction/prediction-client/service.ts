import {
  addEstimationToIssuesWithChangeLog,
  Issue,
  IssueWithChangeLog,
  IssueWithTimeSpent,
} from '@/lib/issue/issue.service';
import { postBackEnd } from '@/lib/backend.service';
import { getApi, postApi, validateData } from '@/lib/jira.service';
import { z } from 'zod';
import { Board } from '@/lib/board.service';
import { Sprint } from '@/lib/sprint.service';

export async function getIssuesFromBacklog(
  boardId: Board['id'],
  accessToken: string,
  cloudId: string
): Promise<IssueWithChangeLog[]> {
  const issues = await getApi(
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
  backlogIssues: IssueWithChangeLog[],
  futureSprintIssues: IssueWithChangeLog[],
  accessToken: string,
  cloudId: string
): Promise<IssueWithTimeSpent[][]> {
  const simpleIssuesIn = await fetchPrediction(
    [...backlogIssues, ...futureSprintIssues],
    accessToken,
    cloudId
  );

  const backlogIssuesWithPrediction = addPredictedTimeSpentToIssues(backlogIssues, simpleIssuesIn);
  const futureSprintIssuesWithPrediction = addPredictedTimeSpentToIssues(
    futureSprintIssues,
    simpleIssuesIn
  );

  return [backlogIssuesWithPrediction, futureSprintIssuesWithPrediction];
}

export async function moveIssueToBacklog(
  issueId: Issue['id'],
  accessToken: string,
  cloudId: string
) {
  const response = await postApi(
    `/rest/agile/1.0/backlog/issue`,
    {},
    { issues: [issueId] },
    accessToken,
    cloudId
  );

  console.log('response', response);
}

export async function moveIssueToSprint(
  issueId: Issue['id'],
  sprintId: Sprint['id'],
  accessToken: string,
  cloudId: string
) {
  const response = await postApi(
    `/rest/agile/1.0/sprint/${sprintId}/issue`,
    {},
    { issues: [issueId] },
    accessToken,
    cloudId
  );

  console.log('response', response);
}
