'use client';
import { useState } from 'react';
import { IssueWithTimeSpent } from '@/lib/issue/issue.service';
import IssueTable from '@/components/active-issue-table';

interface PredictionClientProps {
  backlogIssuesWithPrediction: IssueWithTimeSpent[];
  futureSprintIssuesWithPrediction: IssueWithTimeSpent[];
}

export default function PredictionClient({
  backlogIssuesWithPrediction,
  futureSprintIssuesWithPrediction,
}: PredictionClientProps) {
  const [backlogIssues, setBacklogIssues] = useState<IssueWithTimeSpent[]>(
    backlogIssuesWithPrediction
  );
  const [futureSprintIssues, setFutureSprintIssues] = useState<IssueWithTimeSpent[]>(
    futureSprintIssuesWithPrediction
  );

  return (
    <div className="flex flex-col gap-5">
      <IssueTable issues={futureSprintIssues} label="Nouveau Sprint" timeSpentLabel="Temps prévu" />
      <IssueTable issues={backlogIssues} label="Backlog" timeSpentLabel="Temps prévu" />
    </div>
  );
}
