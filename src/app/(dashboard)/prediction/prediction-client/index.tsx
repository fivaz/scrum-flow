'use client';
import { useEffect, useState } from 'react';
import Loading from '@/components/loading';
import { getIssuesFromBacklogWithPrediction } from '@/app/(dashboard)/prediction/prediction-client/service';
import { Board } from '@/lib/board.service';
import { IssueWithTimeSpent } from '@/lib/issue/issue.service';
import IssueTable from '@/components/active-issue-table';

interface PredictionClientProps {
  board: Board;
  accessToken: string;
  cloudId: string;
}

export default function PredictionClient({ board, accessToken, cloudId }: PredictionClientProps) {
  const [isLoading, setLoading] = useState<boolean>(false);
  const [issues, setIssues] = useState<IssueWithTimeSpent[]>([]);

  useEffect(() => {
    setLoading(true);
    getIssuesFromBacklogWithPrediction(board.id, accessToken, cloudId).then((issues) => {
      setIssues(issues);
      setLoading(false);
    });
  }, [accessToken, board.id, cloudId]);

  return (
    <div className="text-2xl font-bold">
      PredictionClient
      {isLoading && <Loading></Loading>}
      <IssueTable issues={issues} />
    </div>
  );
}
