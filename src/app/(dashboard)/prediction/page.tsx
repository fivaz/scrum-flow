import PredictionClient from '@/app/(dashboard)/prediction/prediction-client';
import { getAuthData } from '@/lib/jira.service';
import { getBoards, getCurrentBoard } from '@/lib/board.service';
import EmptyState from '@/components/empty-state';
import { Suspense } from 'react';
import BoardSelector from '@/components/board-selector';
import { getFutureSprint } from '@/lib/sprint.service';
import { getIssuesFromSprintWithChangelog } from '@/lib/issue/issue.service';
import {
  getIssuesFromBacklog,
  getIssuesWithPrediction,
} from '@/app/(dashboard)/prediction/prediction-client/service';

interface PredictionProps {
  searchParams: {
    [key: string]: string | string[] | undefined;
    boardId: string | undefined;
  };
}

export default async function Prediction({ searchParams }: PredictionProps) {
  const { accessToken, cloudId } = await getAuthData();
  const boards = await getBoards(accessToken, cloudId);
  const board = getCurrentBoard(boards, searchParams.boardId);

  if (!board) {
    return (
      <EmptyState
        title="Aucun board trouvé"
        description="Vous n'avez pas encore créé un board de type Scrum sur votre projet Jira"
      />
    );
  }

  const sprint = await getFutureSprint(board.id, accessToken, cloudId);

  console.log(sprint);

  const [backlogIssues, futureSprintIssues] = await Promise.all([
    getIssuesFromBacklog(board.id, accessToken, cloudId),
    getIssuesFromSprintWithChangelog(board.id, sprint.id, accessToken, cloudId),
  ]);

  const [backlogIssuesWithPrediction, futureSprintIssuesWithPrediction] =
    await getIssuesWithPrediction(backlogIssues, futureSprintIssues, accessToken, cloudId);

  return (
    <div className="flex flex-col gap-5">
      <div className="flex justify-end items-center">
        <Suspense fallback={<></>}>
          <BoardSelector currentBoard={board} boards={boards} />
        </Suspense>
      </div>

      <PredictionClient
        sprint={sprint}
        backlogIssuesWithPrediction={backlogIssuesWithPrediction}
        futureSprintIssuesWithPrediction={futureSprintIssuesWithPrediction}
        accessToken={accessToken}
        cloudId={cloudId}
      />
    </div>
  );
}
