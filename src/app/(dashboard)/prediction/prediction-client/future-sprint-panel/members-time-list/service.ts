import { Member } from '@/app/(dashboard)/schedules/calendar/member.service';
import { Sprint } from '@/lib/sprint.service';
import {
  expandRecurringEvents,
  Schedule,
} from '@/app/(dashboard)/schedules/calendar/schedule.service';
import { formatMilliseconds } from '@/lib/formatters';
import { calculateTotalMinutes } from '@/lib/issue/issue-time-spent.service';
import { parseISO } from 'date-fns';

export type WithRequiredProperty<Type, Key extends keyof Type> = Type & {
  [Property in Key]-?: Type[Property];
};

export function getTimeForSprintFormatted(
  member: Member,
  sprint: Sprint,
  schedules: Schedule[]
): string {
  if (!sprint.startDate || !sprint.endDate) {
    return 'début et fin du sprint non définis';
  }

  return formatMilliseconds(
    getTimeForSprint(
      member,
      sprint as WithRequiredProperty<Sprint, 'startDate' | 'endDate'>,
      schedules
    )
  );
}

function getTimeForSprint(member: Member, sprint: Sprint, schedules: Schedule[]): number {
  if (!sprint.startDate || !sprint.endDate) {
    return -1;
  }

  const memberSchedules = schedules.filter((schedule) => schedule.memberId === member.accountId);

  const workingShifts = expandRecurringEvents(memberSchedules);

  return calculateTotalMinutes(workingShifts, parseISO(sprint.startDate), parseISO(sprint.endDate));
}

export function getTimeAvailableByMember(
  sprint: Sprint,
  members: Member[],
  schedules: Schedule[]
): Record<Member['accountId'], number> {
  const timeByMember: Record<Member['accountId'], number> = {};

  members.forEach((member) => {
    timeByMember[member.accountId] = getTimeForSprint(member, sprint, schedules);
  });

  return timeByMember;
}

export function getTotalTimeAvailable(
  availableTimes: Record<Member['accountId'], number>,
  memberIds: Member['accountId'][]
): number {
  return memberIds.reduce((total, accountId) => {
    return total + (availableTimes[accountId] || 0);
  }, 0);
}

export function formatTimeAvailable(time: number): string {
  if (time < 0) {
    return 'non définie';
  }

  return formatMilliseconds(time);
}
