import { ClosedSprint } from '@/lib/sprint.service';
import { intervalToDuration, parseISO } from 'date-fns';
import { formatMilliseconds, myFormatDuration } from '@/lib/formatters';
import { IssueWithTimeSpent } from '@/lib/issue/issue.service';

export function formatSprintDuration(sprint: ClosedSprint): string {
  const duration = intervalToDuration({
    start: parseISO(sprint.startDate),
    end: parseISO(sprint.endDate),
  });

  if (duration.hours === 23 && duration.minutes === 59) {
    duration.days = (duration.days || 0) + 1;
    duration.hours = undefined;
    duration.minutes = undefined;
  }

  return myFormatDuration(duration);
}

export function getTimeByPoint(actualTimeSpent: number, actualEffort: number) {
  if (actualEffort === 0) {
    return 0;
  }

  return actualTimeSpent / actualEffort;
}

export function getTimeByPointFormatted(actualTimeSpent: number, actualEffort: number) {
  if (actualEffort === 0) {
    return '0 min';
  }

  return formatMilliseconds(getTimeByPoint(actualTimeSpent, actualEffort));
}

export function getSumOfTimeSpent(issues: IssueWithTimeSpent[]) {
  return issues.reduce((total, issue) => total + (issue.timeSpent || 0), 0);
}
