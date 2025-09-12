'use client';
import { useCallback, useEffect, useState } from 'react';
import { IssueWithTimeSpent } from '@/lib/issue/issue.service';
import { Sprint } from '@/lib/sprint.service';
import { HTML5Backend } from 'react-dnd-html5-backend';
import { DndProvider } from 'react-dnd';

import DraggableIssueTable from '@/app/[boardId]/prediction/prediction-board-server/prediction-board-client/draggable-issue-table/DraggableIssueTable';
import FutureSprintPanel from '@/app/[boardId]/prediction/prediction-board-server/prediction-board-client/future-sprint-panel/FutureSprintPanel';
import { Schedule } from '@/lib/schedule.service';
import { Member } from '@/lib/member.service';
import { driver } from 'driver.js';
import { steps } from './steps';

interface DemoPredictionBoardClientProps {
  sprint: Sprint;
  backlogIssuesWithPrediction: IssueWithTimeSpent[];
  futureSprintIssuesWithPrediction: IssueWithTimeSpent[];
  schedules: Schedule[];
  members: Member[];
}

export default function DemoPredictionBoardClient({
  sprint,
  backlogIssuesWithPrediction,
  futureSprintIssuesWithPrediction,
  schedules,
  members,
}: DemoPredictionBoardClientProps) {
  const [backlogIssues, setBacklogIssues] = useState<IssueWithTimeSpent[]>(
    backlogIssuesWithPrediction
  );
  const [futureSprintIssues, setFutureSprintIssues] = useState<IssueWithTimeSpent[]>(
    futureSprintIssuesWithPrediction
  );

  useEffect(() => {
    driver({
      showProgress: true,
      steps,
    }).drive();
  }, []);

  const moveIssue = useCallback(
    async (id: string, listName: string) => {
      if (listName === 'Backlog') {
        const issueToMove = futureSprintIssues.find((issue) => issue.id === id);

        if (issueToMove) {
          setFutureSprintIssues((prevState) =>
            prevState.filter((issue) => issue.id !== issueToMove.id)
          );
          setBacklogIssues((prevState) => [issueToMove, ...prevState]);
        }
      } else {
        const issueToMove = backlogIssues.find((issue) => issue.id === id);
        if (issueToMove) {
          setBacklogIssues((prevState) => prevState.filter((issue) => issue.id !== issueToMove.id));
          setFutureSprintIssues((prevState) => [...prevState, issueToMove]);
        }
      }
    },
    [futureSprintIssues, backlogIssues]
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
