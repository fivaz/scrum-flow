import ClosedSprintPanel from '@/app/[boardId]/report/sprints-section/closed-sprint-panel';
import SprintAccuracyChart from '@/app/[boardId]/report/sprints-section/sprint-accuracy-chart';
import { demoPreviousSprints } from '@/app/demo/lib/previous-sprints';

export default async function InitPage() {
  return (
    <>
      <div className="flex flex-col gap-5">
        <SprintAccuracyChart sprints={demoPreviousSprints} />

        {demoPreviousSprints.map((sprint) => (
          <ClosedSprintPanel key={sprint.id} sprint={sprint} />
        ))}
      </div>

      {/*<BoardSelectorServer accessToken={accessToken} cloudId={cloudId} currentBoard={board} />*/}
    </>
  );
}
