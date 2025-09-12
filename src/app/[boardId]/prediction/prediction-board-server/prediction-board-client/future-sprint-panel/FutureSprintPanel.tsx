import { Sprint } from '@/lib/sprint.service';
import { IssueWithTimeSpent } from '@/lib/issue/issue.service';
import { Schedule } from '@/lib/schedule.service';
import { Member } from '@/lib/member.service';
import MembersTimeList from '@/app/[boardId]/prediction/prediction-board-server/prediction-board-client/future-sprint-panel/members-time-list/MembersTimeList';
import { ReactNode, useState } from 'react';
import { getSumOfEstimations } from '@/app/[boardId]/report/sprint-effort';
import { formatMilliseconds } from '@/lib/formatters';
import Notification from '@/components/notification/Notification';
import { format, parseISO } from 'date-fns';
import {
  getTimeAvailableByMember,
  getTotalAvailableTime,
} from '@/app/[boardId]/prediction/prediction-board-server/prediction-board-client/future-sprint-panel/members-time-list/service';
import classNames from 'classnames';
import { handleMemberSelect } from '@/app/[boardId]/schedules/calendar/service';
import { nextSprintEstimatedTimeId } from '@/app/demo/prediction/steps';

function formatDate(dateISO?: string): ReactNode {
  if (!dateISO) {
    return <span className="text-red-500">non définie</span>;
  }
  return <span>{format(parseISO(dateISO), 'dd/MM/yyyy à HH:mm')}</span>;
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

  const timeByMember = getTimeAvailableByMember(sprint, members, schedules);

  const totalAvailableTime = getTotalAvailableTime(timeByMember, selectedMemberIds);

  return (
    <>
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
          <div>
            Temps nécessaire estimé:{' '}
            <span
              id={nextSprintEstimatedTimeId}
              className={classNames({ 'text-red-500': necessaryTime > totalAvailableTime })}>
              {formatMilliseconds(necessaryTime)}
            </span>
          </div>
        </div>
      </div>
      <MembersTimeList
        members={members}
        timeByMember={timeByMember}
        totalAvailableTime={totalAvailableTime}
        selectedMemberIds={selectedMemberIds}
        handleMemberSelect={(memberId) =>
          handleMemberSelect(memberId, selectedMemberIds, setSelectedMemberIds)
        }
      />
    </>
  );
}
