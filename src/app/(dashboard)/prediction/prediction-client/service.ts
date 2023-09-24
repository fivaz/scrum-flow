import {
  addEstimationToIssuesWithChangeLog,
  Issue,
  IssueWithChangeLog,
  IssueWithTimeSpent,
} from '@/lib/issue/issue.service';
import { postBackEnd } from '@/lib/backend.service';
import { callApi, validateData } from '@/lib/jira.service';
import { z } from 'zod';
import * as PATH from 'path';

export type SimpleIssue = {
  id: string;
  estimation: number | null;
  timeSpent: number;
  completedDate: string;
};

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
