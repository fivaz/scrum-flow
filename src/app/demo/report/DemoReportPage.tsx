'use client';
import { useEffect } from 'react';
import { driver } from 'driver.js';
import { steps } from './steps';
import SprintAccuracyChart from '@/app/[boardId]/report/sprints-section/sprint-accuracy-chart/SprintAccuracyChart';
import { demoPreviousSprints } from '@/app/demo/lib/previous-sprints';
import ClosedSprintPanel from '@/app/[boardId]/report/sprints-section/closed-sprint-panel/ClosedSprintPanel';

export default function DemoReportPage() {
  useEffect(() => {
    driver({
      showProgress: true,
      steps,
    }).drive();
  }, []);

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
