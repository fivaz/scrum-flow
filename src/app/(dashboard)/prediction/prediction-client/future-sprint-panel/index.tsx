import { format, parseISO } from 'date-fns';
import { Sprint } from '@/lib/sprint.service';
import { IssueWithTimeSpent } from '@/lib/issue/issue.service';
import { Schedule } from '@/app/(dashboard)/schedules/calendar/schedule.service';
import { Member } from '@/app/(dashboard)/schedules/calendar/member.service';
import MembersTimeList from '@/app/(dashboard)/prediction/prediction-client/future-sprint-panel/members-time-list';
import { useState } from 'react';
import { getSumOfEstimations } from '@/app/(dashboard)/report/sprint-effort';
import { formatMilliseconds } from '@/lib/formatters';

function formatDate(dateISO?: string): string {
  if (!dateISO) {
    return 'non définie';
  }
  return format(parseISO(dateISO), 'dd/MM/yyyy à HH:mm');
}

function getSumOfTimeSpentFormatted(issues: IssueWithTimeSpent[]): string {
  const timeSpent = issues.reduce((total, issue) => total + (issue.timeSpent || 0), 0);
  return formatMilliseconds(timeSpent);
}

interface FutureSprintPanelProps {
  sprint: Sprint;
  issues: IssueWithTimeSpent[];
  schedules: Schedule[];
  members: Member[];
}

export default function FutureSprintPanel({
  sprint,
  issues,
  schedules,
  members,
}: FutureSprintPanelProps) {
  const [availableTime, setAvailableTime] = useState<number>(0);

  return (
    <div>
      <div className="flex justify-between items-center">
        <div>
          <h3 className="text-lg leading-6 font-medium text-gray-700 mb-2">
            Sprint: {sprint.name}
          </h3>
          <div className="text-sm text-gray-500">
            <div>Début : {formatDate(sprint.startDate)}</div>
            <div>Fin :{formatDate(sprint.endDate)}</div>
          </div>
        </div>
        <div className="text-right text-sm text-gray-500">
          <div>
            Story points: <span className="font-bold">{getSumOfEstimations(issues)}</span>
          </div>
          <div>Temps estimé: {getSumOfTimeSpentFormatted(issues)}</div>
        </div>
      </div>
      <MembersTimeList members={members} sprint={sprint} schedules={schedules} />
    </div>
  );
}
