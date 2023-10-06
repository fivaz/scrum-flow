import { getBoards, getCurrentBoard } from '@/lib/board.service';
import { Suspense } from 'react';
import { getAuthDataServer } from '@/lib/jira.service';
import EmptyState from '@/components/empty-state';
import { getActiveSprint } from '@/lib/sprint.service';
import SprintPanel from '@/app/(dashboard)/sprint/active-issue-table-list/sprint-panel';
import BoardSelector from '@/components/board-selector';
import ActiveIssueTableListSkeleton from '@/app/(dashboard)/sprint/active-issue-table-list-skeleton';
import ActiveIssueTableList from '@/app/(dashboard)/sprint/active-issue-table-list';
import { UnauthorizedError } from '@/lib/UnauthorizedError';
import Reload from '@/components/error/reload';
import AlertForSchedulesServer from '@/components/alert-for-schedules-server';

interface ActiveSprintPageProps {
  searchParams: {
    [key: string]: string | string[] | undefined;
    boardId: string | undefined;
    attempt: string | undefined;
  };
}
export default async function ActiveSprintPage({ searchParams }: ActiveSprintPageProps) {
  try {
    const { accessToken, cloudId } = await getAuthDataServer();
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

    const sprint = await getActiveSprint(board.id, accessToken, cloudId);

    return (
      <>
        <Suspense fallback={<></>}>
          <BoardSelector currentBoard={board} boards={boards} />
        </Suspense>

        {sprint ? (
          <>
            <SprintPanel sprint={sprint} />
            <Suspense fallback={<ActiveIssueTableListSkeleton />}>
              <ActiveIssueTableList
                board={board}
                sprint={sprint}
                accessToken={accessToken}
                cloudId={cloudId}
              />
            </Suspense>
            <Suspense fallback={<></>}>
              <AlertForSchedulesServer accessToken={accessToken} cloudId={cloudId} />
            </Suspense>
          </>
        ) : (
          <EmptyState
            title="Aucun Sprint active trouvé"
            description="Vous n'avez pas encore démarré votre Sprint sur Jira"
          />
        )}
      </>
    );
  } catch (error) {
    if (error instanceof UnauthorizedError) {
      return <Reload attempt={searchParams.attempt} />;
    }
  }
}
