'use client';
import { useCallback, useState } from 'react';
import { IssueWithTimeSpent } from '@/lib/issue/issue.service';
import { Sprint } from '@/lib/sprint.service';
import { HTML5Backend } from 'react-dnd-html5-backend';
import { DndProvider } from 'react-dnd';
import {
  moveIssueToBacklog,
  moveIssueToSprint,
} from '@/app/[boardId]/prediction/prediction-board-server/prediction-board-client/service';
import DraggableIssueTable from '@/app/[boardId]/prediction/prediction-board-server/prediction-board-client/draggable-issue-table/DraggableIssueTable';
import FutureSprintPanel from '@/app/[boardId]/prediction/prediction-board-server/prediction-board-client/future-sprint-panel/FutureSprintPanel';
import { Schedule } from '@/lib/schedule.service';
import { Member } from '@/lib/member.service';
import { Session } from 'next-auth';
import { getAccessTokenClient } from '@/lib/account';

interface PredictionBoardClientProps {
  sprint: Sprint;
  backlogIssuesWithPrediction: IssueWithTimeSpent[];
  futureSprintIssuesWithPrediction: IssueWithTimeSpent[];
  schedules: Schedule[];
  members: Member[];
  cloudId: string;
  session: Session;
}

export default function PredictionBoardClient({
  sprint,
  backlogIssuesWithPrediction,
  futureSprintIssuesWithPrediction,
  schedules,
  members,
  cloudId,
  session,
}: PredictionBoardClientProps) {
  const [backlogIssues, setBacklogIssues] = useState<IssueWithTimeSpent[]>(
    backlogIssuesWithPrediction
  );
  const [futureSprintIssues, setFutureSprintIssues] = useState<IssueWithTimeSpent[]>(
    futureSprintIssuesWithPrediction
  );

  const moveIssue = useCallback(
    async (id: string, listName: string) => {
      const accessToken = await getAccessTokenClient();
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
