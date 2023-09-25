import PredictionClient from '@/app/(dashboard)/prediction/prediction-client';
import { getAuthData } from '@/lib/jira.service';
import { getBoards, getCurrentBoard } from '@/lib/board.service';
import EmptyState from '@/components/empty-state';
import { Suspense } from 'react';
import BoardSelector from '@/components/board-selector';
import { getIssuesWithPrediction } from '@/app/(dashboard)/prediction/service';
import { getMembers } from '@/app/(dashboard)/schedules/calendar/member.service';
import { getSchedules } from '@/app/(dashboard)/schedules/calendar/schedule.service';
import { getFutureSprint } from '@/lib/sprint.service';

interface PredictionPageProps {
  searchParams: {
    [key: string]: string | string[] | undefined;
    boardId: string | undefined;
  };
}

export default async function PredictionPage({ searchParams }: PredictionPageProps) {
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

  const sprint = await getFutureSprint(board.id, accessToken, cloudId);

  if (!sprint) {
    return (
      <EmptyState
        title="Aucun future sprint trouvé"
        description="Vous n'avez pas encore créé votre prochain Sprint sur Jira"
      />
    );
  }

  const [[backlogIssues, futureSprintIssues], members, schedules] = await Promise.all([
    getIssuesWithPrediction(board.id, sprint.id, accessToken, cloudId),
    getMembers(accessToken, cloudId),
    getSchedules(accessToken, cloudId),
  ]);

  return (
    <>
      <Suspense fallback={<></>}>
        <BoardSelector currentBoard={board} boards={boards} />
      </Suspense>

      <PredictionClient
        sprint={sprint}
        backlogIssuesWithPrediction={backlogIssues}
        futureSprintIssuesWithPrediction={futureSprintIssues}
        schedules={schedules}
        members={members}
        accessToken={accessToken}
        cloudId={cloudId}
      />
    </>
  );
}
