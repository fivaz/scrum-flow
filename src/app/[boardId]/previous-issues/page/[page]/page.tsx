import { Suspense } from 'react';
import { getAuthDataServer } from '@/lib/jira.service';
import { getCurrentBoard } from '@/lib/board.service';
import EmptyState from '@/components/empty-state/EmptyState';
import PreviousIssueTableServer from '@/app/[boardId]/previous-issues/previous-issue-table-server/PreviousIssueTableServer';
import BoardSelectorServer from '@/components/board-selector-server/BoardSelectorServer';
import { redirect } from 'next/navigation';
import { boardPages } from '@/components/layout/dashboard-layout-server/dashboard-layout-client/service';

interface PreviousIssuesPageProps {
  params: Promise<{
    boardId: string;
    page: string;
  }>;
}

export default async function PreviousIssuesPage(props: PreviousIssuesPageProps) {
  const params = await props.params;
  const pageNumber = Number(params.page);
  if (isNaN(pageNumber) || pageNumber === 0) {
    redirect(`/${params.boardId}/${boardPages[4].href}`);
  }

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
      <PreviousIssueTableServer
        board={board}
        accessToken={accessToken}
        cloudId={cloudId}
        page={Number(params.page)}
      />

      <Suspense fallback={<></>}>
        <BoardSelectorServer accessToken={accessToken} cloudId={cloudId} currentBoard={board} />
      </Suspense>
    </>
  );
}
