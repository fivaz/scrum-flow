import { getAuthDataServer } from '@/lib/jira.service';
import { getCurrentBoard } from '@/lib/board.service';
import EmptyState from '@/components/empty-state/EmptyState';
import { Suspense } from 'react';
import PredictionBoardServer from '@/app/[boardId]/prediction/prediction-board-server/PredictionBoardServer';
import PredictionBoardSkeleton from '@/app/[boardId]/prediction/prediction-board-server/prediction-board-client/prediction-board-skeleton/PredictionBoardSkeleton';

import BoardSelectorServer from '@/components/board-selector-server/BoardSelectorServer';

interface PredictionPageProps {
  params: Promise<{
    boardId: string | undefined;
  }>;
}

export default async function PredictionPage(props: PredictionPageProps) {
  const params = await props.params;

  const { accessToken, cloudId } = await getAuthDataServer();
  const board = await getCurrentBoard(params.boardId, accessToken, cloudId);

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
      <Suspense fallback={<PredictionBoardSkeleton />}>
        <PredictionBoardServer boardId={board.id} accessToken={accessToken} cloudId={cloudId} />
      </Suspense>

      <Suspense fallback={<></>}>
        <BoardSelectorServer accessToken={accessToken} cloudId={cloudId} currentBoard={board} />
      </Suspense>
    </>
  );
}
