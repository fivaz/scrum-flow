import EmptyState from '@/components/empty-state';
import { getFutureSprint } from '@/lib/sprint.service';
import { getIssuesWithPrediction } from '@/app/(dashboard)/prediction/service';
import { getMembers } from '@/app/(dashboard)/schedules/calendar/member.service';
import { getSchedules } from '@/app/(dashboard)/schedules/calendar/schedule.service';
import { Board } from '@/lib/board.service';
import PredictionBoardClient from '@/app/(dashboard)/prediction/prediction-board-server/prediction-board-client';

interface PredictionBoardServerProps {
  boardId: Board['id'];
  accessToken: string;
  cloudId: string;
}

export default async function PredictionBoardServer({
  boardId,
  accessToken,
  cloudId,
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
      accessToken={accessToken}
      cloudId={cloudId}
    />
  );
}
