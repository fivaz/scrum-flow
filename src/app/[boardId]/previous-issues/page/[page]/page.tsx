import { Suspense } from 'react';
import { getAuthData } from '@/lib/jira.service';
import { getCurrentBoard } from '@/lib/board.service';
import EmptyState from '@/components/empty-state';
import PreviousIssueTableServer from '@/app/[boardId]/previous-issues/previous-issue-table-server';
import Reload from '@/components/error/reload';
import { getServerSession } from 'next-auth/next';
import authOptions from '@/app/api/auth/[...nextauth]/auth-options';
import BoardSelectorServer from '@/components/board-selector-server';
import { redirect } from 'next/navigation';
import { boardPages } from '@/components/layout/dashboard-layout-server/dashboard-layout-client/service';

interface PreviousIssuesPageProps {
  searchParams: {
    attempt: string | undefined;
  };
  params: {
    boardId: string;
    page: string;
  };
}

export default async function PreviousIssuesPage({
  params,
  searchParams,
}: PreviousIssuesPageProps) {
  const pageNumber = Number(params.page);
  if (isNaN(pageNumber) || pageNumber === 0) {
    redirect(`/${params.boardId}/${boardPages[4].href}/page/1`);
  }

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
        <PreviousIssueTableServer
          board={board}
          accessToken={accessToken}
          cloudId={cloudId}
          session={session}
          page={Number(params.page)}
        />

        <Suspense fallback={<></>}>
          <BoardSelectorServer accessToken={accessToken} cloudId={cloudId} currentBoard={board} />
        </Suspense>
      </>
    );
  } catch (error) {
    return <Reload attempt={searchParams.attempt} />;
  }
}
