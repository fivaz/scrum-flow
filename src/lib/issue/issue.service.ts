import { z } from 'zod';
import { MemberSchema } from '@/lib/member.service';
import { getApi, validateData } from '@/lib/jira.service';
import { getBoardConfiguration } from '@/lib/board.service';
import { ActiveSprint, ClosedSprint, Pagination } from '@/lib/sprint.service';
import { isAfter, isBefore, parseISO } from 'date-fns';

export const IssueSchema = z.object({
  id: z.string(),
  key: z.string(),
  fields: z.object({
    summary: z.string(),
    assignee: MemberSchema.nullable(),
    status: z.object({
      id: z.string(),
      name: z.string(),
      statusCategory: z.object({
        id: z.number(),
        name: z.string(),
      }),
    }),
  }),
  estimation: z.number().nullable(),
});

export type Issue = z.infer<typeof IssueSchema>;

const IssueWithChangeLogSchema = IssueSchema.merge(
  z.object({
    changelog: z.object({
      startAt: z.number(),
      maxResults: z.number(),
      total: z.number(),
      histories: z.array(
        z.object({
          id: z.string(),
          created: z.string(),
          items: z.array(
            z.object({
              field: z.string(),
              fieldId: z.string().optional(),
              from: z.string().nullable(),
              fromString: z.string().nullable(),
              to: z.string().nullable(),
              toString: z.string().nullable(),
            })
          ),
        })
      ),
    }),
  })
);

export type IssueWithChangeLog = z.infer<typeof IssueWithChangeLogSchema>;

export type IssueWithTimeSpent = IssueWithChangeLog & {
  timeSpent: number;
};

export async function addEstimationToIssuesWithChangeLog(
  boardId: number,
  issuesPaginated: unknown,
  accessToken: string,
  cloudId: string
): Promise<{ issues: IssueWithChangeLog[]; total: number }> {
  const configuration = await getBoardConfiguration(boardId, accessToken, cloudId);

  const IssueSchemaTransformation = z.object({
    startAt: z.number(),
    maxResults: z.number(),
    total: z.number(),
    issues: z.array(
      z
        .object({
          fields: z
            .object({
              [configuration.estimation.field.fieldId]: z.number().nullable(),
            })
            .passthrough(),
        })
        .passthrough()
    ),
  });

  const { issues, total } = validateData(IssueSchemaTransformation, issuesPaginated);

  const issuesWithEstimation = issues.map((issue) => ({
    ...issue,
    estimation: issue.fields[configuration.estimation.field.fieldId],
  }));

  return {
    issues: validateData(z.array(IssueWithChangeLogSchema), issuesWithEstimation),
    total,
  };
}

export async function getIssuesFromSprintWithChangelog(
  boardId: number,
  sprintId: number,
  accessToken: string,
  cloudId: string
): Promise<IssueWithChangeLog[]> {
  const issuesPaginated = await getApi(
    `/rest/agile/1.0/board/${boardId}/sprint/${sprintId}/issue`,
    {
      expand: 'changelog',
      jql: 'issuetype=Story OR issuetype=Task',
    },
    accessToken,
    cloudId
  );

  const { issues } = await addEstimationToIssuesWithChangeLog(
    boardId,
    issuesPaginated,
    accessToken,
    cloudId
  );
  return issues;
}

export async function getIssuesWithChangelog(
  boardId: number,
  accessToken: string,
  cloudId: string,
  jql: string,
  pagination?: Pagination
): Promise<{ issues: IssueWithChangeLog[]; total: number }> {
  const response = await getApi(
    `/rest/agile/1.0/board/${boardId}/issue`,
    {
      expand: 'changelog',
      jql: `(issuetype=Story OR issuetype=Task) ${jql}`,
      ...pagination,
    },
    accessToken,
    cloudId
  );

  return await addEstimationToIssuesWithChangeLog(boardId, response, accessToken, cloudId);
}

export function getStatusHistory(
  histories: IssueWithChangeLog['changelog']['histories']
): IssueWithChangeLog['changelog']['histories'] {
  // remove history that isn't about status
  const remainingHistories = histories.map((history) => {
    return {
      ...history,
      items: history.items.filter((item) => item.fieldId === 'status'),
    };
  });

  return remainingHistories.filter((history) => history.items.length > 0);
}

export function getHistoryFromSprint(
  sprint: ClosedSprint | ActiveSprint,
  histories: IssueWithChangeLog['changelog']['histories']
): IssueWithChangeLog['changelog']['histories'] {
  const sprintStart = parseISO(sprint.startDate);
  const sprintEnd = parseISO(sprint?.completeDate || sprint.endDate);
  return histories.filter((history) => {
    const historyCreated = parseISO(history.created);
    return !(isBefore(historyCreated, sprintStart) || isAfter(historyCreated, sprintEnd));
  });
}
