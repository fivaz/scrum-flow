'use client';
import { useCallback, useState } from 'react';
import { IssueWithTimeSpent } from '@/lib/issue/issue.service';
import { Sprint } from '@/lib/sprint.service';
import DraggableIssueTable from '@/components/draggable-issue-table';
import { HTML5Backend } from 'react-dnd-html5-backend';
import { DndProvider } from 'react-dnd';

interface PredictionClientProps {
  sprint: Sprint;
  backlogIssuesWithPrediction: IssueWithTimeSpent[];
  futureSprintIssuesWithPrediction: IssueWithTimeSpent[];
}

export default function PredictionClient({
  sprint,
  backlogIssuesWithPrediction,
  futureSprintIssuesWithPrediction,
}: PredictionClientProps) {
  const [backlogIssues, setBacklogIssues] = useState<IssueWithTimeSpent[]>(
    backlogIssuesWithPrediction
  );
  const [futureSprintIssues, setFutureSprintIssues] = useState<IssueWithTimeSpent[]>(
    futureSprintIssuesWithPrediction
  );

  const moveIssue = useCallback(
    (id: string, listName: string) => {
      if (listName === 'Backlog') {
        const issueToMove = futureSprintIssues.find((issue) => issue.id === id);

        if (issueToMove) {
          setFutureSprintIssues((prevState) =>
            prevState.filter((issue) => issue.id !== issueToMove.id)
          );
          setBacklogIssues((prevState) => [...prevState, issueToMove]);
        }
      } else {
        const issueToMove = backlogIssues.find((issue) => issue.id === id);
        if (issueToMove) {
          setBacklogIssues((prevState) => prevState.filter((issue) => issue.id !== issueToMove.id));
          setFutureSprintIssues((prevState) => [...prevState, issueToMove]);
        }
      }
    },
    [backlogIssues, futureSprintIssues]
  );

  return (
    <div className="flex flex-col gap-5">
      <div></div>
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
