import { z, ZodError } from 'zod';
import { getApi, validateData } from '@/lib/jira.service';

const BoardSchema = z.object({
  id: z.number(),
  name: z.string(),
  location: z.object({
    projectId: z.number(),
    avatarURI: z.string(),
    name: z.string(),
  }),
});

export type Board = z.infer<typeof BoardSchema>;

const BoardListSchema = z.object({
  maxResults: z.number(),
  startAt: z.number(),
  total: z.number(),
  isLast: z.boolean(),
  values: z.array(BoardSchema),
});

async function filterBoards(
  boards: Board[],
  accessToken: string,
  cloudId: string
): Promise<Board[]> {
  const promises = boards.map(async (board) => {
    if (await isBoardScrum(board.id, accessToken, cloudId)) {
      return board;
    }
    return null;
  });

  const results = await Promise.all(promises);

  return results.filter((board) => board !== null) as Board[];
}

async function isBoardScrum(
  boardId: number,
  accessToken: string,
  cloudId: string
): Promise<boolean> {
  try {
    await getBoardConfiguration(boardId, accessToken, cloudId);
    return true;
  } catch (error) {
    if (!(error instanceof ZodError)) {
      throw error;
    }
    return false;
  }
}

export async function getBoards(accessToken: string, cloudId: string): Promise<Board[]> {
  const response = await getApi(`/rest/agile/1.0/board/`, {}, accessToken, cloudId);

  const { values } = validateData(BoardListSchema, response);

  return filterBoards(values, accessToken, cloudId);
}

export async function getBoard(
  boardId: number,
  accessToken: string,
  cloudId: string
): Promise<Board | undefined> {
  try {
    const response = await getApi(`/rest/agile/1.0/board/${boardId}`, {}, accessToken, cloudId);
    const board = validateData(BoardSchema, response);

    if (await isBoardScrum(board.id, accessToken, cloudId)) {
      return board;
    }
  } catch (error) {}
}

export async function getCurrentBoard(
  boardIdString: string | undefined,
  accessToken: string,
  cloudId: string
): Promise<Board | undefined> {
  const boardId = Number(boardIdString);

  if (isNaN(boardId) || boardId === 0) {
    const [firstBoard] = await getBoards(accessToken, cloudId);
    return firstBoard;
  }

  return getBoard(boardId, accessToken, cloudId);
}

const BoardConfigurationSchema = z.object({
  estimation: z.object({
    type: z.string(),
    field: z.object({
      fieldId: z.string(),
      displayName: z.string(),
    }),
  }),
});

type BoardConfiguration = z.infer<typeof BoardConfigurationSchema>;

export async function getBoardConfiguration(
  boardId: number,
  accessToken: string,
  cloudId: string
): Promise<BoardConfiguration> {
  const response = await getApi(
    `/rest/agile/1.0/board/${boardId}/configuration`,
    {},
    accessToken,
    cloudId
  );

  return validateData(BoardConfigurationSchema, response);
}
