import { Suspense } from 'react';
import BoardSelector from '@/components/board-selector';
import { getAuthData } from '@/lib/jira.service';
import { getBoards, getCurrentBoard } from '@/lib/board.service';
import EmptyState from '@/components/empty-state';
import PreviousIssueTableServer from '@/app/(dashboard)/previous-issues/previous-issue-table-server';
import PreviousIssueTableSkeleton from '@/app/(dashboard)/previous-issues/previous-issue-table-server/previous-issue-table/previous-issue-table-skeleton';
import { UnauthorizedError } from '@/lib/UnauthorizedError';
import Reload from '@/components/error/reload';
import { getServerSession } from 'next-auth/next';
import authOptions from '@/app/api/auth/[...nextauth]/auth-options';

interface PreviousIssuesPageProps {
  searchParams: {
    [key: string]: string | string[] | undefined;
    boardId: string | undefined;
    attempt: string | undefined;
  };
}

export default async function PreviousIssuesPage({ searchParams }: PreviousIssuesPageProps) {
  try {
    const session = await getServerSession(authOptions);
    if (!session) {
      return;
    }
    const { accessToken, cloudId } = await getAuthData(session);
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

        <Suspense fallback={<PreviousIssueTableSkeleton />}>
          <PreviousIssueTableServer
            board={board}
            accessToken={accessToken}
            cloudId={cloudId}
            session={session}
          />
        </Suspense>
      </>
    );
  } catch (error) {
    if (error instanceof UnauthorizedError) {
      return <Reload attempt={searchParams.attempt} />;
    }
  }
}
