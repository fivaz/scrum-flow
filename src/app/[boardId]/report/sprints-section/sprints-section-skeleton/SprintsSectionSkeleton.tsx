import ClosedSprintHeaderSkeleton from '@/app/[boardId]/report/sprints-section/closed-sprint-panel/closed-sprint-header/closed-sprint-header-skeleton/ClosedSprintHeaderSkeleton';
import SprintAccuracyChartSkeleton from '../sprint-accuracy-chart/sprint-accuracy-chart-skeleton/SprintAccuracyChartSkeleton';
import ClosedIssueTableSkeleton from '../closed-sprint-panel/closed-issue-table/closed-issue-table-skeleton/ClosedIssueTableSkeleton';

interface SprintsSectionSkeletonProps {}

export default function SprintsSectionSkeleton({}: SprintsSectionSkeletonProps) {
  return (
    <div className="flex flex-col gap-5">
      <SprintAccuracyChartSkeleton />
      {[0, 1, 2].map((item) => (
        <div key={item}>
          <ClosedSprintHeaderSkeleton />
          <ClosedIssueTableSkeleton />
        </div>
      ))}
    </div>
  );
}
