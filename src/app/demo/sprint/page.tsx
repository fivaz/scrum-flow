import SprintPanel from '@/app/[boardId]/sprint/active-issue-table-list/sprint-panel';
import { addWeeks } from 'date-fns';
import IssueTable from '@/app/[boardId]/sprint/active-issue-table-list/active-issue-table';

export default async function InitPage() {
  const sprint = {
    name: 'Demo Sprint',
    startDate: new Date().toISOString(),
    endDate: addWeeks(new Date(), 1).toISOString(),
  };

  const toDoIssues = [
    {
      id: 'SCRUM-16',
      key: 'SCRUM-16',
      fields: {
        summary: 'Persist finished issues in database',
      },
      estimation: 5,
      timeSpent: 0,
    },
    {
      id: 'SCRUM-17',
      key: 'SCRUM-17',
      fields: {
        summary: 'Fix bug related to refresh login token',
      },
      estimation: 3,
      timeSpent: 0,
    },
    {
      id: 'SCRUM-18',
      key: 'SCRUM-18',
      fields: {
        summary: 'Implement Drag and Drop for issues',
      },
      estimation: 7,
      timeSpent: 0,
    },
  ];
  const doingIssues = [
    {
      id: 'SCRUM-19',
      key: 'SCRUM-19',
      fields: {
        summary: 'Optimize database queries for faster performance',
      },
      estimation: 8,
      timeSpent: 12000000,
    },
  ];
  const doneIssues = [
    {
      id: 'SCRUM-20',
      key: 'SCRUM-20',
      fields: {
        summary: 'Create user-friendly interface for settings page',
      },
      estimation: 6,
      timeSpent: 20000000,
    },
    {
      id: 'SCRUM-21',
      key: 'SCRUM-21',
      fields: {
        summary: 'Improve error handling for file uploads',
      },
      estimation: 4,
      timeSpent: 10000000,
    },
    {
      id: 'SCRUM-22',
      key: 'SCRUM-22',
      fields: {
        summary: 'Integrate notification system for real-time updates',
      },
      estimation: 9,
      timeSpent: 159000000,
    },
    {
      id: 'SCRUM-23',
      key: 'SCRUM-23',
      fields: {
        summary: 'Enhance accessibility features for visually impaired users',
      },
      estimation: 5,
      timeSpent: 36000000,
    },
  ];

  return (
    <>
      <SprintPanel sprint={sprint} />
      <div className="flex flex-col gap-6 mt-4">
        <IssueTable label="To Do" issues={toDoIssues}></IssueTable>
        <IssueTable label="Doing" issues={doingIssues}></IssueTable>
        <IssueTable label="Done" issues={doneIssues}></IssueTable>
      </div>
    </>
  );
}
