import { getAuthData } from '@/lib/jira.service';
import { getCurrentBoard } from '@/lib/board.service';
import EmptyState from '@/components/empty-state';
import { Suspense } from 'react';
import PredictionBoardServer from '@/app/[boardId]/prediction/prediction-board-server';
import PredictionBoardSkeleton from '@/app/[boardId]/prediction/prediction-board-server/prediction-board-client/prediction-board-skeleton';
import Reload from '@/components/error/reload';
import { getServerSession } from 'next-auth/next';
import authOptions from '@/app/api/auth/[...nextauth]/auth-options';
import BoardSelectorServer from '@/components/board-selector-server';

interface PredictionPageProps {
  searchParams: Promise<{
    attempt: string | undefined;
  }>;
  params: Promise<{
    boardId: string | undefined;
  }>;
}

export default async function PredictionPage(props: PredictionPageProps) {
  const searchParams = await props.searchParams;
  const params = await props.params;
  try {
    const session = await getServerSession(authOptions);
    if (!session) {
      return;
    }
    const { accessToken, cloudId } = await getAuthData(session);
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
          <PredictionBoardServer
            boardId={board.id}
            accessToken={accessToken}
            cloudId={cloudId}
            session={session}
          />
        </Suspense>

        <Suspense fallback={<></>}>
          <BoardSelectorServer accessToken={accessToken} cloudId={cloudId} currentBoard={board} />
        </Suspense>
      </>
    );
  } catch (error) {
    return <Reload attempt={searchParams.attempt} />;
  }
}
