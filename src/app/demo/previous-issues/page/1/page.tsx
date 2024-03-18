import DemoPreviousIssueTable from '@/app/demo/previous-issues/DemoPreviousIssueTable';
import { demoDoneIssues } from '@/app/demo/previous-sprints';

export default async function InitPage() {
  return <DemoPreviousIssueTable issues={demoDoneIssues} />;
}
