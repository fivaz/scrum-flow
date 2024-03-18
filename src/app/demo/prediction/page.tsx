import DemoPredictionBoardClient from '@/app/demo/prediction/DemoPredictionBoardClient';
import { addWeeks } from 'date-fns';
import { demoMembers } from '@/app/demo/lib/members';
import { demoSchedules } from '@/app/demo/lib/schedules';
import { IssueWithTimeSpent } from '@/lib/issue/issue.service';

export default async function InitPage() {
  const sprint = {
    id: 1,
    state: '',
    name: 'New Sprint',
    startDate: new Date().toISOString(),
    endDate: addWeeks(new Date(), 1).toISOString(),
    originBoardId: 1,
  };

  const futureSprintIssues = [
    {
      id: '10040',
      key: 'SCRUM-40',
      fields: {
        summary:
          'Enable support for multiple languages and locales to cater to a diverse user base',
      },
      estimation: 8,
      timeSpent: 10 * 60 * 60 * 1000,
    },
    {
      id: '10041',
      key: 'SCRUM-41',
      fields: {
        summary:
          'Perform security penetration testing to identify and mitigate potential vulnerabilities in the application',
      },
      estimation: 15,
      timeSpent: 20 * 60 * 60 * 1000,
    },
    {
      id: '10042',
      key: 'SCRUM-42',
      fields: {
        summary:
          'Set up performance monitoring and logging infrastructure to track application performance and diagnose issues',
      },
      estimation: 15,
      timeSpent: 18 * 60 * 60 * 1000,
    },
  ] as IssueWithTimeSpent[];

  const backlogIssues = [
    {
      id: '10030',
      key: 'SCRUM-30',
      fields: {
        summary: 'Develop a role-based access control system allowing users with different roles',
      },
      estimation: 4,
      timeSpent: 6 * 60 * 60 * 1000,
    },
    {
      id: '10031',
      key: 'SCRUM-31',
      fields: {
        summary:
          ' Enable real-time notifications for users to receive updates on relevant events within the application',
      },
      estimation: 21,
      timeSpent: 25 * 60 * 60 * 1000,
    },
    {
      id: '10032',
      key: 'SCRUM-32',
      fields: {
        summary:
          'Refactor monolithic components into modular services to improve maintainability and scalability',
      },
      estimation: 12,
      timeSpent: 14 * 60 * 60 * 1000,
    },
  ] as IssueWithTimeSpent[];

  return (
    <DemoPredictionBoardClient
      sprint={sprint}
      backlogIssuesWithPrediction={backlogIssues}
      futureSprintIssuesWithPrediction={futureSprintIssues}
      schedules={demoSchedules}
      members={demoMembers}
    />
  );
}
