import { Suspense } from 'react';
import BoardSelector from '@/components/board-selector';
import { getAuthData } from '@/lib/jira.service';
import { getBoards, getCurrentBoard } from '@/lib/board.service';
import EmptyState from '@/components/empty-state';
import ActiveIssueTableSkeleton from '@/components/active-issue-table/active-issue-table-skeleton';
import PreviousIssueTableServer from '@/app/(dashboard)/previous-issues/previous-issue-table-server';

interface PreviousIssuesProps {
  searchParams: {
    [key: string]: string | string[] | undefined;
    boardId: string | undefined;
  };
}

export default async function PreviousIssues({ searchParams }: PreviousIssuesProps) {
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

  return (
    <div className="flex flex-col gap-5 relative">
      <div className="flex justify-end items-center">
        <Suspense fallback={<></>}>
          <BoardSelector currentBoard={board} boards={boards} />
        </Suspense>
      </div>

      <Suspense fallback={<ActiveIssueTableSkeleton />}>
        <PreviousIssueTableServer board={board} accessToken={accessToken} cloudId={cloudId} />
      </Suspense>
    </div>
  );
}
