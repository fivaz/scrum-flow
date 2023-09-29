import { z } from 'zod';
import { getApi, validateData } from '@/lib/jira.service';

const SprintSchema = z.object({
  id: z.number(),
  state: z.string(),
  name: z.string(),
  startDate: z.string().optional(),
  endDate: z.string().optional(),
  completeDate: z.string().optional(),
  originBoardId: z.number(),
});

export type Sprint = z.infer<typeof SprintSchema>;

const ActiveSprintSchema = SprintSchema.merge(
  z.object({
    startDate: z.string(),
    endDate: z.string(),
    completeDate: z.undefined(),
  })
);

export type ActiveSprint = z.infer<typeof ActiveSprintSchema>;

export const ClosedSprintSchema = SprintSchema.merge(
  z.object({
    startDate: z.string(),
    endDate: z.string(),
    completeDate: z.string(),
  })
);

export type ClosedSprint = z.infer<typeof ClosedSprintSchema>;

export async function getActiveSprint(
  boardId: number,
  accessToken: string,
  cloudId: string
): Promise<ActiveSprint | undefined> {
  const response = await getApi(
    `/rest/agile/1.0/board/${boardId}/sprint`,
    { state: 'active' },
    accessToken,
    cloudId
  );

  const JiraResponseSchema = z.object({
    maxResults: z.number(),
    startAt: z.number(),
    isLast: z.boolean(),
    values: z.array(ActiveSprintSchema),
  });

  const validatedResponse = validateData(JiraResponseSchema, response);

  return validatedResponse.values[0];
}

export type Pagination = {
  maxResults: string;
  startAt: string;
};

export async function getClosedSprints(
  boardId: number,
  accessToken: string,
  cloudId: string,
  pagination?: Pagination
): Promise<ClosedSprint[]> {
  const response = await getApi(
    `/rest/agile/1.0/board/${boardId}/sprint`,
    { state: 'closed', ...pagination },
    accessToken,
    cloudId
  );

  const JiraResponseSchema = z.object({
    maxResults: z.number(),
    startAt: z.number(),
    isLast: z.boolean(),
    values: z.array(ClosedSprintSchema),
  });

  const { values: sprints } = validateData(JiraResponseSchema, response);

  return sprints;

  // const sprintsWithIssuesOrNull: Array<ClosedSprint | null> = await Promise.all(
  //   sprints.map(async (sprint) => {
  //     if (await hasIssues(boardId, sprint.id, accessToken, cloudId)) {
  //       return sprint;
  //     }
  //     return null;
  //   })
  // );

  // return sprintsWithIssuesOrNull.filter((sprint): sprint is ClosedSprint => sprint !== null);
}

export async function hasIssues(
  boardId: number,
  sprintId: number,
  accessToken: string,
  cloudId: string
): Promise<boolean> {
  const response = await getApi(
    `/rest/agile/1.0/board/${boardId}/sprint/${sprintId}/issue`,
    {
      maxResults: '1',
    },
    accessToken,
    cloudId
  );

  const IssueSchema = z.object({
    startAt: z.number(),
    maxResults: z.number(),
    total: z.number(),
    issues: z.array(z.unknown()),
  });

  const validatedResponse = validateData(IssueSchema, response);

  return validatedResponse.issues.length === 1;
}

export async function getFutureSprint(boardId: number, accessToken: string, cloudId: string) {
  const response = await getApi(
    `/rest/agile/1.0/board/${boardId}/sprint`,
    { state: 'future' },
    accessToken,
    cloudId
  );

  const JiraResponseSchema = z.object({
    maxResults: z.number(),
    startAt: z.number(),
    isLast: z.boolean(),
    values: z.array(SprintSchema),
  });

  const validatedResponse = validateData(JiraResponseSchema, response);

  return validatedResponse.values[0];
}
