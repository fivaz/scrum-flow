import { getCurrentBoard } from '@/lib/board.service';
import { Suspense } from 'react';
import { getAuthDataServer } from '@/lib/jira.service';
import EmptyState from '@/components/empty-state/EmptyState';
import SprintsSection from '@/app/[boardId]/report/sprints-section/SprintsSection';
import SprintsSectionSkeleton from '@/app/[boardId]/report/sprints-section/sprints-section-skeleton/SprintsSectionSkeleton';
import AlertForSchedulesServer from '@/components/alert-for-schedules-server/AlertForSchedulesServer';
import BoardSelectorServer from '@/components/board-selector-server/BoardSelectorServer';

interface PreviousSprintPageProps {
  params: Promise<{
    boardId: string | undefined;
  }>;
}

export default async function SprintReportPage(props: PreviousSprintPageProps) {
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
      <Suspense fallback={<SprintsSectionSkeleton />}>
        <SprintsSection board={board} accessToken={accessToken} cloudId={cloudId} />
      </Suspense>

      <Suspense fallback={<></>}>
        <BoardSelectorServer accessToken={accessToken} cloudId={cloudId} currentBoard={board} />
      </Suspense>

      <Suspense fallback={<></>}>
        <AlertForSchedulesServer accessToken={accessToken} cloudId={cloudId} />
      </Suspense>
    </>
  );
}
