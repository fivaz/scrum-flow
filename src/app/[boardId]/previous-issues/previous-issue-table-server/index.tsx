import { Board } from '@/lib/board.service';
import { getPreviousIssues } from '@/app/[boardId]/previous-issues/previous-issue-table-server/service';
import PreviousIssueTable from '@/app/[boardId]/previous-issues/previous-issue-table-server/previous-issue-table';
import { Session } from 'next-auth';

interface PreviousIssueTableProps {
  board: Board;
  accessToken: string;
  cloudId: string;
  session: Session;
  page: string;
}

export default async function PreviousIssueTableServer({
  board,
  accessToken,
  cloudId,
  session,
  page,
}: PreviousIssueTableProps) {
  const maxResults = 5;
  const startAt = (Number(page) - 1) * maxResults;
  const issues = await getPreviousIssues(board, accessToken, cloudId, {
    maxResults: `${maxResults}`,
    startAt: `${startAt}`,
  });

  return <PreviousIssueTable issues={issues} cloudId={cloudId} session={session} />;
}
