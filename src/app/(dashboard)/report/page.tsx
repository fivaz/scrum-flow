import { getBoards, getCurrentBoard } from '@/lib/board.service';
import { Suspense } from 'react';
import BoardSelector from '../../../components/board-selector';
import { getAuthDataServer } from '@/lib/jira.service';
import EmptyState from '@/components/empty-state';
import SprintsSection from '@/app/(dashboard)/report/sprints-section';
import SprintsSectionSkeleton from '@/app/(dashboard)/report/sprints-section/sprints-section-skeleton';
import { UnauthorizedError } from '@/lib/UnauthorizedError';
import Reload from '@/components/error/reload';
import AlertForSchedulesServer from '@/components/alert-for-schedules-server';

interface PreviousSprintPageProps {
  searchParams: {
    [key: string]: string | string[] | undefined;
    boardId: string | undefined;
    attempt: string | undefined;
  };
}

export default async function SprintReportPage({ searchParams }: PreviousSprintPageProps) {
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

    return (
      <>
        <Suspense fallback={<></>}>
          <BoardSelector currentBoard={board} boards={boards} />
        </Suspense>

        <Suspense fallback={<SprintsSectionSkeleton />}>
          <SprintsSection board={board} accessToken={accessToken} cloudId={cloudId} />
        </Suspense>

        <Suspense fallback={<></>}>
          <AlertForSchedulesServer accessToken={accessToken} cloudId={cloudId} />
        </Suspense>
      </>
    );
  } catch (error) {
    if (error instanceof UnauthorizedError) {
      return <Reload attempt={searchParams.attempt} />;
    }
  }
}
