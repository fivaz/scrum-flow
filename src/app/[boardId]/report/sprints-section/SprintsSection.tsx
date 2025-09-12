import ClosedSprintPanel from '@/app/[boardId]/report/sprints-section/closed-sprint-panel/ClosedSprintPanel';
import { getClosedSprints } from '@/lib/sprint.service';
import { getClosedSprintsBreakThrough } from '@/app/[boardId]/report/sprints-section/service';
import SprintAccuracyChart from '@/app/[boardId]/report/sprints-section/sprint-accuracy-chart/SprintAccuracyChart';
import { Board } from '@/lib/board.service';
import EmptyState from '@/components/empty-state/EmptyState';

interface SprintsSectionProps {
  board: Board;
  accessToken: string;
  cloudId: string;
}

export default async function SprintsSection({ board, accessToken, cloudId }: SprintsSectionProps) {
  const sprints = await getClosedSprints(board.id, accessToken, cloudId);

  if (sprints.length === 0) {
    return (
      <EmptyState title="Aucun sprint trouvé" description="Vous n'avez pas encore fini un Sprint" />
    );
  }

  const sprintsBreakThrough = await getClosedSprintsBreakThrough(
    sprints,
    board,
    accessToken,
    cloudId
  );

  return (
    <div className="flex flex-col gap-5">
      <SprintAccuracyChart sprints={sprintsBreakThrough} />

      {sprintsBreakThrough.map((sprint) => (
        <ClosedSprintPanel key={sprint.id} sprint={sprint} />
      ))}
    </div>
  );
}
