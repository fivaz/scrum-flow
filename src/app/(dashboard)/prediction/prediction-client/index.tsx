'use client';
import { useEffect, useState } from 'react';
import Loading from '@/components/loading';
import {
  getIssuesFromBacklogWithPrediction,
  sendIssues,
} from '@/app/(dashboard)/prediction/prediction-client/service';
import { Board } from '@/lib/board.service';
import ButtonWithLoading from '@/components/button-with-loading';
import { IssueWithTimeSpent } from '@/lib/issue/issue.service';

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
      <ButtonWithLoading
        onClick={async () => {
          setLoading(true);
          await sendIssues(board, accessToken, cloudId);
          setLoading(false);
        }}
        isLoading={isLoading}>
        Réévaluer les issues
      </ButtonWithLoading>
      {isLoading && <Loading></Loading>}
      {issues.map((issue) => (
        <p key={issue.key}>{issue.key}</p>
      ))}
    </div>
  );
}
