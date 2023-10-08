import { Board } from '@/lib/board.service';
import { getPreviousIssues } from '@/app/[boardId]/previous-issues/previous-issue-table-server/service';
import PreviousIssueTable from '@/app/[boardId]/previous-issues/previous-issue-table-server/previous-issue-table';
import { Session } from 'next-auth';
import PaginationTab from '@/components/pagination-tab';
import { boardPages } from '@/components/layout/dashboard-layout-server/dashboard-layout-client/service';

interface PreviousIssueTableProps {
  board: Board;
  accessToken: string;
  cloudId: string;
  session: Session;
  page: number;
}

export default async function PreviousIssueTableServer({
  board,
  accessToken,
  cloudId,
  session,
  page,
}: PreviousIssueTableProps) {
  const maxResults = 20;
  const startAt = (page - 1) * maxResults;
  const { issues, total } = await getPreviousIssues(board, accessToken, cloudId, {
    maxResults: `${maxResults}`,
    startAt: `${startAt}`,
  });

  return (
    <div className="flex flex-col items-center gap-3">
      <div className="w-full">
        <PreviousIssueTable issues={issues} cloudId={cloudId} session={session} />
      </div>
      <PaginationTab
        total={total}
        maxResults={maxResults}
        currentPage={page}
        boardId={board.id}
        pageSection={boardPages[4].href}
      />
    </div>
  );
}
