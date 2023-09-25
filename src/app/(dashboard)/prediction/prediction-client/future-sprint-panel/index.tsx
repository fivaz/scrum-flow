import { format, parseISO } from 'date-fns';
import { Sprint } from '@/lib/sprint.service';
import { IssueWithTimeSpent } from '@/lib/issue/issue.service';

function formatDate(dateISO?: string): string {
  if (!dateISO) {
    return 'non définie';
  }
  return format(parseISO(dateISO), 'dd/MM/yyyy à HH:mm');
}

interface FutureSprintPanelProps {
  sprint: Sprint;
  issues: IssueWithTimeSpent[];
}

export default function FutureSprintPanel({ sprint, issues }: FutureSprintPanelProps) {
  return (
    <div>
      <h3 className="text-lg leading-6 font-medium text-gray-700 mb-2">Sprint: {sprint.name}</h3>
      <div className="text-sm text-gray-500">
        <div>Début : {formatDate(sprint.startDate)}</div>
        <div>Fin :{formatDate(sprint.endDate)}</div>
      </div>
    </div>
  );
}
