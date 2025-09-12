import EmptyState from '@/components/empty-state/EmptyState';
import { getFutureSprint } from '@/lib/sprint.service';
import { getIssuesWithPrediction } from '@/app/[boardId]/prediction/service';
import { getMembers } from '@/lib/member.service';
import { getSchedules } from '@/lib/schedule.service';
import { Board } from '@/lib/board.service';
import PredictionBoardClient from '@/app/[boardId]/prediction/prediction-board-server/prediction-board-client/PredictionBoardClient';
import { Session } from 'next-auth';

interface PredictionBoardServerProps {
  boardId: Board['id'];
  accessToken: string;
  cloudId: string;
  session: Session;
}

export default async function PredictionBoardServer({
  boardId,
  accessToken,
  cloudId,
  session,
}: PredictionBoardServerProps) {
  const sprint = await getFutureSprint(boardId, accessToken, cloudId);

  if (!sprint) {
    return (
      <EmptyState
        title="Aucun Sprint futur trouvé"
        description="Vous n'avez pas encore créé votre prochain Sprint sur Jira"
      />
    );
  }

  const [[backlogIssues, futureSprintIssues], members, schedules] = await Promise.all([
    getIssuesWithPrediction(boardId, sprint.id, accessToken, cloudId),
    getMembers(accessToken, cloudId),
    getSchedules(accessToken, cloudId),
  ]);

  return (
    <PredictionBoardClient
      sprint={sprint}
      backlogIssuesWithPrediction={backlogIssues}
      futureSprintIssuesWithPrediction={futureSprintIssues}
      schedules={schedules}
      members={members}
      cloudId={cloudId}
      session={session}
    />
  );
}
