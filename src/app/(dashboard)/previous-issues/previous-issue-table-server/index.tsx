import { Board } from '@/lib/board.service';
import { getPreviousIssues } from '@/app/(dashboard)/previous-issues/previous-issue-table-server/service';
import PreviousIssueTable from '@/app/(dashboard)/previous-issues/previous-issue-table-server/previous-issue-table';

interface PreviousIssueTableProps {
  board: Board;
  accessToken: string;
  cloudId: string;
}

export default async function PreviousIssueTableServer({
  board,
  accessToken,
  cloudId,
}: PreviousIssueTableProps) {
  const issues = await getPreviousIssues(board, accessToken, cloudId);

  return <PreviousIssueTable issues={issues} accessToken={accessToken} cloudId={cloudId} />;
}
