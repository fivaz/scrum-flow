import { SprintBreakThrough } from '@/app/[boardId]/report/sprints-section/service';
import ClosedIssueTable from './closed-issue-table/ClosedIssueTable';
import ClosedSprintHeader from '@/app/[boardId]/report/sprints-section/closed-sprint-panel/closed-sprint-header/ClosedSprintHeader';

interface ClosedSprintPanelProps {
  sprint: SprintBreakThrough;
}

export default function ClosedSprintPanel({ sprint }: ClosedSprintPanelProps) {
  return (
    <div>
      <ClosedSprintHeader sprint={sprint} />

      <ClosedIssueTable sprint={sprint} />
    </div>
  );
}
