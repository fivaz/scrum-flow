import { Sprint } from '@/lib/sprint.service';
import { IssueWithTimeSpent } from '@/lib/issue/issue.service';
import { Schedule } from '@/app/(dashboard)/schedules/calendar/schedule.service';
import { Member } from '@/app/(dashboard)/schedules/calendar/member.service';
import MembersTimeList from '@/app/(dashboard)/prediction/prediction-client/future-sprint-panel/members-time-list';
import { useState } from 'react';
import { getSumOfEstimations } from '@/app/(dashboard)/report/sprint-effort';
import { formatMilliseconds } from '@/lib/formatters';
import { handleMemberSelect } from '@/app/(dashboard)/schedules/calendar';
import { format, parseISO } from 'date-fns';
import Notification from '@/components/notification';

export function formatDate(dateISO?: string): string {
  if (!dateISO) {
    return 'non définie';
  }
  return format(parseISO(dateISO), 'dd/MM/yyyy à HH:mm');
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
  const necessaryTime = issues.reduce((total, issue) => total + (issue.timeSpent || 0), 0);

  const [selectedMemberIds, setSelectedMemberIds] = useState<string[]>(
    members.map((member) => member.accountId)
  );

  const [showNotification, setShowNotification] = useState<boolean>(
    !sprint.startDate || !sprint.endDate
  );

  return (
    <div>
      <Notification show={showNotification} setShow={setShowNotification}>
        Vous dévez saisir la date début et fin de votre sprint sur Jira pour pouvoir calculer le
        temps nécessaire estimé
      </Notification>
      <div className="flex justify-between items-center">
        <div>
          <h3 className="text-lg leading-6 font-medium text-gray-700 mb-2">
            Sprint: {sprint.name}
          </h3>
          <div className="text-sm text-gray-500">
            <div>Début : {formatDate(sprint.startDate)}</div>
            <div>Fin : {formatDate(sprint.endDate)}</div>
          </div>
        </div>
        <div className="text-right text-sm text-gray-500">
          <div>
            Story points: <span className="font-bold">{getSumOfEstimations(issues)}</span>
          </div>
          <div>Temps nécessaire estimé: {formatMilliseconds(necessaryTime)}</div>
        </div>
      </div>
      <MembersTimeList
        members={members}
        sprint={sprint}
        schedules={schedules}
        selectedMemberIds={selectedMemberIds}
        handleMemberSelect={(memberId) =>
          handleMemberSelect(memberId, selectedMemberIds, setSelectedMemberIds)
        }
      />
    </div>
  );
}
