import { getAuthData } from '@/lib/jira.service';
import { getBoards, getCurrentBoard } from '@/lib/board.service';
import EmptyState from '@/components/empty-state';
import { Suspense } from 'react';
import BoardSelector from '@/components/board-selector';
import PredictionBoardServer from '@/app/(dashboard)/prediction/prediction-board-server';
import PredictionBoardSkeleton from '@/app/(dashboard)/prediction/prediction-board-server/prediction-board-client/prediction-board-skeleton';
import { UnauthorizedError } from '@/lib/UnauthorizedError';
import Reload from '@/components/error/reload';

interface PredictionPageProps {
  searchParams: {
    [key: string]: string | string[] | undefined;
    boardId: string | undefined;
    attempt: string | undefined;
  };
}

export default async function PredictionPage({ searchParams }: PredictionPageProps) {
  try {
    const { accessToken, cloudId } = await getAuthData();
    const boards = await getBoards(accessToken, cloudId);
    const board = getCurrentBoard(boards, searchParams.boardId);

    if (!board) {
      return (
        <EmptyState
          title="Aucun Board trouvé"
          description="Vous n'avez pas encore créé un board de type Scrum sur votre projet Jira"
        />
      );
    }

    return (
      <>
        <Suspense fallback={<></>}>
          <BoardSelector currentBoard={board} boards={boards} />
        </Suspense>

        <Suspense fallback={<PredictionBoardSkeleton />}>
          <PredictionBoardServer boardId={board.id} accessToken={accessToken} cloudId={cloudId} />
        </Suspense>
      </>
    );
  } catch (error) {
    if (error instanceof UnauthorizedError) {
      return <Reload attempt={searchParams.attempt} />;
    }
  }
}
