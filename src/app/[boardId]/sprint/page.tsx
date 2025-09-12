import { getCurrentBoard } from '@/lib/board.service';
import { Suspense } from 'react';
import { getAuthDataServer } from '@/lib/jira.service';
import EmptyState from '@/components/empty-state/EmptyState';
import { getActiveSprint } from '@/lib/sprint.service';
import AlertForSchedulesServer from '@/components/alert-for-schedules-server/AlertForSchedulesServer';
import SprintPanel from '@/app/[boardId]/sprint/active-issue-table-list/sprint-panel/SprintPanel';
import ActiveIssueTableListSkeleton from '@/app/[boardId]/sprint/active-issue-table-list-skeleton/ActiveIssueTableListSkeleton';
import ActiveIssueTableList from '@/app/[boardId]/sprint/active-issue-table-list/ActiveIssueTableList';
import BoardSelectorServer from '@/components/board-selector-server/BoardSelectorServer';
import Reload from '@/components/error/reload/Reload';

interface ActiveSprintPageProps {
  searchParams: Promise<{
    attempt: string | undefined;
  }>;
  params: Promise<{
    boardId: string | undefined;
  }>;
}
export default async function ActiveSprintPage(props: ActiveSprintPageProps) {
  const searchParams = await props.searchParams;
  const params = await props.params;
  try {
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

    const sprint = await getActiveSprint(board.id, accessToken, cloudId);

    return (
      <>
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
        <Suspense fallback={<></>}>
          <BoardSelectorServer accessToken={accessToken} cloudId={cloudId} currentBoard={board} />
        </Suspense>
      </>
    );
  } catch (error) {
    return <Reload attempt={searchParams.attempt} />;
  }
}
