import { Board } from '@/lib/board.service';
import { getPreviousIssues } from '@/app/(dashboard)/previous-issues/previous-issue-table-server/service';
import PreviousIssueTable from '@/app/(dashboard)/previous-issues/previous-issue-table-server/previous-issue-table';
import { Session } from 'next-auth';

interface PreviousIssueTableProps {
  board: Board;
  accessToken: string;
  cloudId: string;
  session: Session;
}

export default async function PreviousIssueTableServer({
  board,
  accessToken,
  cloudId,
  session,
}: PreviousIssueTableProps) {
  const issues = await getPreviousIssues(board, accessToken, cloudId);

  return <PreviousIssueTable issues={issues} cloudId={cloudId} session={session} />;
}
