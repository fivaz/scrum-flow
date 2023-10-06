'use client';
import { useCallback, useState } from 'react';
import { IssueWithTimeSpent } from '@/lib/issue/issue.service';
import { Sprint } from '@/lib/sprint.service';
import { HTML5Backend } from 'react-dnd-html5-backend';
import { DndProvider } from 'react-dnd';
import {
  moveIssueToBacklog,
  moveIssueToSprint,
} from '@/app/(dashboard)/prediction/prediction-board-server/prediction-board-client/service';
import DraggableIssueTable from '@/app/(dashboard)/prediction/prediction-board-server/prediction-board-client/draggable-issue-table';
import FutureSprintPanel from '@/app/(dashboard)/prediction/prediction-board-server/prediction-board-client/future-sprint-panel';
import { Schedule } from '@/lib/schedule.service';
import { Member } from '@/lib/member.service';
import { useSession } from 'next-auth/react';
import { getAccessToken } from '@/app/api/auth/[...nextauth]/prisma';

interface PredictionBoardClientProps {
  sprint: Sprint;
  backlogIssuesWithPrediction: IssueWithTimeSpent[];
  futureSprintIssuesWithPrediction: IssueWithTimeSpent[];
  schedules: Schedule[];
  members: Member[];
  cloudId: string;
}

export default function PredictionBoardClient({
  sprint,
  backlogIssuesWithPrediction,
  futureSprintIssuesWithPrediction,
  schedules,
  members,
  cloudId,
}: PredictionBoardClientProps) {
  const { data: session } = useSession();

  const [backlogIssues, setBacklogIssues] = useState<IssueWithTimeSpent[]>(
    backlogIssuesWithPrediction
  );
  const [futureSprintIssues, setFutureSprintIssues] = useState<IssueWithTimeSpent[]>(
    futureSprintIssuesWithPrediction
  );

  const moveIssue = useCallback(
    async (id: string, listName: string) => {
      if (!session) {
        return;
      }

      const accessToken = await getAccessToken(session);
      if (!accessToken) {
        return;
      }

      if (listName === 'Backlog') {
        const issueToMove = futureSprintIssues.find((issue) => issue.id === id);

        if (issueToMove) {
          await moveIssueToBacklog(issueToMove.id, accessToken, cloudId);
          setFutureSprintIssues((prevState) =>
            prevState.filter((issue) => issue.id !== issueToMove.id)
          );
          setBacklogIssues((prevState) => [issueToMove, ...prevState]);
        }
      } else {
        const issueToMove = backlogIssues.find((issue) => issue.id === id);
        if (issueToMove) {
          await moveIssueToSprint(issueToMove.id, sprint.id, accessToken, cloudId);
          setBacklogIssues((prevState) => prevState.filter((issue) => issue.id !== issueToMove.id));
          setFutureSprintIssues((prevState) => [...prevState, issueToMove]);
        }
      }
    },
    [session, futureSprintIssues, cloudId, backlogIssues, sprint.id]
  );

  return (
    <div className="flex flex-col gap-5">
      <FutureSprintPanel
        sprint={sprint}
        issues={futureSprintIssues}
        members={members}
        schedules={schedules}
      />
      <DndProvider backend={HTML5Backend}>
        <DraggableIssueTable
          issues={futureSprintIssues}
          label="Nouveau Sprint"
          moveIssue={moveIssue}
        />
        <DraggableIssueTable issues={backlogIssues} label="Backlog" moveIssue={moveIssue} />
      </DndProvider>
    </div>
  );
}
