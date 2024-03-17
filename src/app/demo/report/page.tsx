import ClosedSprintPanel from '@/app/[boardId]/report/sprints-section/closed-sprint-panel';
import { SprintBreakThrough } from '@/app/[boardId]/report/sprints-section/service';
import SprintAccuracyChart from '@/app/[boardId]/report/sprints-section/sprint-accuracy-chart';
import { subWeeks } from 'date-fns';

export default async function InitPage() {
  const sprintsBreakThrough: SprintBreakThrough[] = [
    {
      id: 1,
      state: 'closed',
      name: 'SCRUM Sprint 1',
      startDate: subWeeks(new Date(), 3).toISOString(),
      endDate: subWeeks(new Date(), 2).toISOString(),
      completeDate: subWeeks(new Date(), 2).toISOString(),
      originBoardId: 1,
      estimatedIssues: [
        {
          id: '10005',
          key: 'SCRUM-5',
          fields: {
            summary: 'Implement a user authentication system using OAuth 2.0.',
            assignee: {
              accountId: '712020:48ca8fc9-3d65-4956-9051-acf82cd28f26',
              displayName: 'Stefane Fivaz',
              emailAddress: 'stefan.fivaz@gmail.com',
              avatarUrls: {
                '48x48':
                  'https://secure.gravatar.com/avatar/b849ec8b33cee3be64f5d9abee4b4845?d=https%3A%2F%2Favatar-management--avatars.us-west-2.prod.public.atl-paas.net%2Finitials%2FSF-6.png',
                '24x24':
                  'https://secure.gravatar.com/avatar/b849ec8b33cee3be64f5d9abee4b4845?d=https%3A%2F%2Favatar-management--avatars.us-west-2.prod.public.atl-paas.net%2Finitials%2FSF-6.png',
                '16x16':
                  'https://secure.gravatar.com/avatar/b849ec8b33cee3be64f5d9abee4b4845?d=https%3A%2F%2Favatar-management--avatars.us-west-2.prod.public.atl-paas.net%2Finitials%2FSF-6.png',
                '32x32':
                  'https://secure.gravatar.com/avatar/b849ec8b33cee3be64f5d9abee4b4845?d=https%3A%2F%2Favatar-management--avatars.us-west-2.prod.public.atl-paas.net%2Finitials%2FSF-6.png',
              },
            },
            status: { id: '10002', name: 'Done', statusCategory: { id: 3, name: 'Done' } },
          },
          estimation: 4,
          changelog: {
            startAt: 0,
            maxResults: 13,
            total: 13,
            histories: [],
          },
          timeSpent: 4 * 60 * 60 * 1000,
        },
        {
          id: '10006',
          key: 'SCRUM-6',
          fields: {
            summary: 'Refactor the codebase to adhere to the SOLID principles.',
            assignee: {
              accountId: '712020:48ca8fc9-3d65-4956-9051-acf82cd28f26',
              displayName: 'Stefane Fivaz',
              emailAddress: 'stefan.fivaz@gmail.com',
              avatarUrls: {
                '48x48':
                  'https://secure.gravatar.com/avatar/b849ec8b33cee3be64f5d9abee4b4845?d=https%3A%2F%2Favatar-management--avatars.us-west-2.prod.public.atl-paas.net%2Finitials%2FSF-6.png',
                '24x24':
                  'https://secure.gravatar.com/avatar/b849ec8b33cee3be64f5d9abee4b4845?d=https%3A%2F%2Favatar-management--avatars.us-west-2.prod.public.atl-paas.net%2Finitials%2FSF-6.png',
                '16x16':
                  'https://secure.gravatar.com/avatar/b849ec8b33cee3be64f5d9abee4b4845?d=https%3A%2F%2Favatar-management--avatars.us-west-2.prod.public.atl-paas.net%2Finitials%2FSF-6.png',
                '32x32':
                  'https://secure.gravatar.com/avatar/b849ec8b33cee3be64f5d9abee4b4845?d=https%3A%2F%2Favatar-management--avatars.us-west-2.prod.public.atl-paas.net%2Finitials%2FSF-6.png',
              },
            },
            status: { id: '10002', name: 'Done', statusCategory: { id: 3, name: 'Done' } },
          },
          estimation: 15,
          changelog: {
            startAt: 0,
            maxResults: 14,
            total: 14,
            histories: [],
          },
          timeSpent: 20 * 60 * 60 * 1000,
        },
        {
          id: '10007',
          key: 'SCRUM-7',
          fields: {
            summary: 'create the demo user',
            assignee: {
              accountId: '712020:48ca8fc9-3d65-4956-9051-acf82cd28f26',
              displayName: 'Stefane Fivaz',
              emailAddress: 'stefan.fivaz@gmail.com',
              avatarUrls: {
                '48x48':
                  'https://secure.gravatar.com/avatar/b849ec8b33cee3be64f5d9abee4b4845?d=https%3A%2F%2Favatar-management--avatars.us-west-2.prod.public.atl-paas.net%2Finitials%2FSF-6.png',
                '24x24':
                  'https://secure.gravatar.com/avatar/b849ec8b33cee3be64f5d9abee4b4845?d=https%3A%2F%2Favatar-management--avatars.us-west-2.prod.public.atl-paas.net%2Finitials%2FSF-6.png',
                '16x16':
                  'https://secure.gravatar.com/avatar/b849ec8b33cee3be64f5d9abee4b4845?d=https%3A%2F%2Favatar-management--avatars.us-west-2.prod.public.atl-paas.net%2Finitials%2FSF-6.png',
                '32x32':
                  'https://secure.gravatar.com/avatar/b849ec8b33cee3be64f5d9abee4b4845?d=https%3A%2F%2Favatar-management--avatars.us-west-2.prod.public.atl-paas.net%2Finitials%2FSF-6.png',
              },
            },
            status: { id: '10002', name: 'Done', statusCategory: { id: 3, name: 'Done' } },
          },
          estimation: 1,
          changelog: {
            startAt: 0,
            maxResults: 16,
            total: 16,
            histories: [],
          },
          timeSpent: 0.5 * 60 * 60 * 1000,
        },
        {
          id: '10008',
          key: 'SCRUM-8',
          fields: {
            summary: 'Write unit tests to cover edge cases for the "Add to Cart" feature',
            assignee: {
              accountId: '712020:48ca8fc9-3d65-4956-9051-acf82cd28f26',
              displayName: 'Stefane Fivaz',
              emailAddress: 'stefan.fivaz@gmail.com',
              avatarUrls: {
                '48x48':
                  'https://secure.gravatar.com/avatar/b849ec8b33cee3be64f5d9abee4b4845?d=https%3A%2F%2Favatar-management--avatars.us-west-2.prod.public.atl-paas.net%2Finitials%2FSF-6.png',
                '24x24':
                  'https://secure.gravatar.com/avatar/b849ec8b33cee3be64f5d9abee4b4845?d=https%3A%2F%2Favatar-management--avatars.us-west-2.prod.public.atl-paas.net%2Finitials%2FSF-6.png',
                '16x16':
                  'https://secure.gravatar.com/avatar/b849ec8b33cee3be64f5d9abee4b4845?d=https%3A%2F%2Favatar-management--avatars.us-west-2.prod.public.atl-paas.net%2Finitials%2FSF-6.png',
                '32x32':
                  'https://secure.gravatar.com/avatar/b849ec8b33cee3be64f5d9abee4b4845?d=https%3A%2F%2Favatar-management--avatars.us-west-2.prod.public.atl-paas.net%2Finitials%2FSF-6.png',
              },
            },
            status: { id: '10002', name: 'Done', statusCategory: { id: 3, name: 'Done' } },
          },
          estimation: 8,
          changelog: {
            startAt: 0,
            maxResults: 12,
            total: 12,
            histories: [],
          },
          timeSpent: 5 * 60 * 60 * 1000,
        },
        {
          id: '10009',
          key: 'SCRUM-9',
          fields: {
            summary:
              'Conduct a security audit using tools like OWASP ZAP and address any vulnerabilities found',
            assignee: {
              accountId: '712020:48ca8fc9-3d65-4956-9051-acf82cd28f26',
              displayName: 'Stefane Fivaz',
              emailAddress: 'stefan.fivaz@gmail.com',
              avatarUrls: {
                '48x48':
                  'https://secure.gravatar.com/avatar/b849ec8b33cee3be64f5d9abee4b4845?d=https%3A%2F%2Favatar-management--avatars.us-west-2.prod.public.atl-paas.net%2Finitials%2FSF-6.png',
                '24x24':
                  'https://secure.gravatar.com/avatar/b849ec8b33cee3be64f5d9abee4b4845?d=https%3A%2F%2Favatar-management--avatars.us-west-2.prod.public.atl-paas.net%2Finitials%2FSF-6.png',
                '16x16':
                  'https://secure.gravatar.com/avatar/b849ec8b33cee3be64f5d9abee4b4845?d=https%3A%2F%2Favatar-management--avatars.us-west-2.prod.public.atl-paas.net%2Finitials%2FSF-6.png',
                '32x32':
                  'https://secure.gravatar.com/avatar/b849ec8b33cee3be64f5d9abee4b4845?d=https%3A%2F%2Favatar-management--avatars.us-west-2.prod.public.atl-paas.net%2Finitials%2FSF-6.png',
              },
            },
            status: { id: '10002', name: 'To Do', statusCategory: { id: 2, name: 'To Do' } },
          },
          estimation: 6,
          changelog: {
            startAt: 0,
            maxResults: 14,
            total: 14,
            histories: [],
          },
          timeSpent: 3 * 60 * 60 * 1000,
        },
        {
          id: '10010',
          key: 'SCRUM-10',
          fields: {
            summary: 'Optimize database queries for product search functionality',
            assignee: {
              accountId: '712020:48ca8fc9-3d65-4956-9051-acf82cd28f26',
              displayName: 'Stefane Fivaz',
              emailAddress: 'stefan.fivaz@gmail.com',
              avatarUrls: {
                '48x48':
                  'https://secure.gravatar.com/avatar/b849ec8b33cee3be64f5d9abee4b4845?d=https%3A%2F%2Favatar-management--avatars.us-west-2.prod.public.atl-paas.net%2Finitials%2FSF-6.png',
                '24x24':
                  'https://secure.gravatar.com/avatar/b849ec8b33cee3be64f5d9abee4b4845?d=https%3A%2F%2Favatar-management--avatars.us-west-2.prod.public.atl-paas.net%2Finitials%2FSF-6.png',
                '16x16':
                  'https://secure.gravatar.com/avatar/b849ec8b33cee3be64f5d9abee4b4845?d=https%3A%2F%2Favatar-management--avatars.us-west-2.prod.public.atl-paas.net%2Finitials%2FSF-6.png',
                '32x32':
                  'https://secure.gravatar.com/avatar/b849ec8b33cee3be64f5d9abee4b4845?d=https%3A%2F%2Favatar-management--avatars.us-west-2.prod.public.atl-paas.net%2Finitials%2FSF-6.png',
              },
            },
            status: { id: '10000', name: 'To Do', statusCategory: { id: 2, name: 'To Do' } },
          },
          estimation: 4,
          changelog: {
            startAt: 0,
            maxResults: 14,
            total: 14,
            histories: [],
          },
          timeSpent: 0,
        },
        {
          id: '10011',
          key: 'SCRUM-11',
          fields: {
            summary:
              'Update the UI design of the checkout process to align with the new branding guidelines',
            assignee: {
              accountId: '712020:48ca8fc9-3d65-4956-9051-acf82cd28f26',
              displayName: 'Stefane Fivaz',
              emailAddress: 'stefan.fivaz@gmail.com',
              avatarUrls: {
                '48x48':
                  'https://secure.gravatar.com/avatar/b849ec8b33cee3be64f5d9abee4b4845?d=https%3A%2F%2Favatar-management--avatars.us-west-2.prod.public.atl-paas.net%2Finitials%2FSF-6.png',
                '24x24':
                  'https://secure.gravatar.com/avatar/b849ec8b33cee3be64f5d9abee4b4845?d=https%3A%2F%2Favatar-management--avatars.us-west-2.prod.public.atl-paas.net%2Finitials%2FSF-6.png',
                '16x16':
                  'https://secure.gravatar.com/avatar/b849ec8b33cee3be64f5d9abee4b4845?d=https%3A%2F%2Favatar-management--avatars.us-west-2.prod.public.atl-paas.net%2Finitials%2FSF-6.png',
                '32x32':
                  'https://secure.gravatar.com/avatar/b849ec8b33cee3be64f5d9abee4b4845?d=https%3A%2F%2Favatar-management--avatars.us-west-2.prod.public.atl-paas.net%2Finitials%2FSF-6.png',
              },
            },
            status: { id: '10000', name: 'To Do', statusCategory: { id: 2, name: 'To Do' } },
          },
          estimation: 5,
          changelog: {
            startAt: 0,
            maxResults: 15,
            total: 15,
            histories: [],
          },
          timeSpent: 0,
        },
        {
          id: '10012',
          key: 'SCRUM-12',
          fields: {
            summary: 'Document RESTful API endpoints for customer account management',
            assignee: {
              accountId: '712020:48ca8fc9-3d65-4956-9051-acf82cd28f26',
              displayName: 'Stefane Fivaz',
              emailAddress: 'stefan.fivaz@gmail.com',
              avatarUrls: {
                '48x48':
                  'https://secure.gravatar.com/avatar/b849ec8b33cee3be64f5d9abee4b4845?d=https%3A%2F%2Favatar-management--avatars.us-west-2.prod.public.atl-paas.net%2Finitials%2FSF-6.png',
                '24x24':
                  'https://secure.gravatar.com/avatar/b849ec8b33cee3be64f5d9abee4b4845?d=https%3A%2F%2Favatar-management--avatars.us-west-2.prod.public.atl-paas.net%2Finitials%2FSF-6.png',
                '16x16':
                  'https://secure.gravatar.com/avatar/b849ec8b33cee3be64f5d9abee4b4845?d=https%3A%2F%2Favatar-management--avatars.us-west-2.prod.public.atl-paas.net%2Finitials%2FSF-6.png',
                '32x32':
                  'https://secure.gravatar.com/avatar/b849ec8b33cee3be64f5d9abee4b4845?d=https%3A%2F%2Favatar-management--avatars.us-west-2.prod.public.atl-paas.net%2Finitials%2FSF-6.png',
              },
            },
            status: { id: '10000', name: 'To Do', statusCategory: { id: 2, name: 'To Do' } },
          },
          estimation: 8,
          changelog: {
            startAt: 0,
            maxResults: 13,
            total: 13,
            histories: [],
          },
          timeSpent: 0,
        },
      ],
      actualIssues: [
        {
          id: '10005',
          key: 'SCRUM-5',
          fields: {
            summary: 'Implement a user authentication system using OAuth 2.0.',
            assignee: {
              accountId: '712020:48ca8fc9-3d65-4956-9051-acf82cd28f26',
              displayName: 'Stefane Fivaz',
              emailAddress: 'stefan.fivaz@gmail.com',
              avatarUrls: {
                '48x48':
                  'https://secure.gravatar.com/avatar/b849ec8b33cee3be64f5d9abee4b4845?d=https%3A%2F%2Favatar-management--avatars.us-west-2.prod.public.atl-paas.net%2Finitials%2FSF-6.png',
                '24x24':
                  'https://secure.gravatar.com/avatar/b849ec8b33cee3be64f5d9abee4b4845?d=https%3A%2F%2Favatar-management--avatars.us-west-2.prod.public.atl-paas.net%2Finitials%2FSF-6.png',
                '16x16':
                  'https://secure.gravatar.com/avatar/b849ec8b33cee3be64f5d9abee4b4845?d=https%3A%2F%2Favatar-management--avatars.us-west-2.prod.public.atl-paas.net%2Finitials%2FSF-6.png',
                '32x32':
                  'https://secure.gravatar.com/avatar/b849ec8b33cee3be64f5d9abee4b4845?d=https%3A%2F%2Favatar-management--avatars.us-west-2.prod.public.atl-paas.net%2Finitials%2FSF-6.png',
              },
            },
            status: { id: '10002', name: 'Done', statusCategory: { id: 3, name: 'Done' } },
          },
          estimation: 4,
          changelog: {
            startAt: 0,
            maxResults: 13,
            total: 13,
            histories: [],
          },
          timeSpent: 4 * 60 * 60 * 1000,
        },
        {
          id: '10006',
          key: 'SCRUM-6',
          fields: {
            summary: 'Refactor the codebase to adhere to the SOLID principles.',
            assignee: {
              accountId: '712020:48ca8fc9-3d65-4956-9051-acf82cd28f26',
              displayName: 'Stefane Fivaz',
              emailAddress: 'stefan.fivaz@gmail.com',
              avatarUrls: {
                '48x48':
                  'https://secure.gravatar.com/avatar/b849ec8b33cee3be64f5d9abee4b4845?d=https%3A%2F%2Favatar-management--avatars.us-west-2.prod.public.atl-paas.net%2Finitials%2FSF-6.png',
                '24x24':
                  'https://secure.gravatar.com/avatar/b849ec8b33cee3be64f5d9abee4b4845?d=https%3A%2F%2Favatar-management--avatars.us-west-2.prod.public.atl-paas.net%2Finitials%2FSF-6.png',
                '16x16':
                  'https://secure.gravatar.com/avatar/b849ec8b33cee3be64f5d9abee4b4845?d=https%3A%2F%2Favatar-management--avatars.us-west-2.prod.public.atl-paas.net%2Finitials%2FSF-6.png',
                '32x32':
                  'https://secure.gravatar.com/avatar/b849ec8b33cee3be64f5d9abee4b4845?d=https%3A%2F%2Favatar-management--avatars.us-west-2.prod.public.atl-paas.net%2Finitials%2FSF-6.png',
              },
            },
            status: { id: '10002', name: 'Done', statusCategory: { id: 3, name: 'Done' } },
          },
          estimation: 15,
          changelog: {
            startAt: 0,
            maxResults: 14,
            total: 14,
            histories: [],
          },
          timeSpent: 20 * 60 * 60 * 1000,
        },
        {
          id: '10007',
          key: 'SCRUM-7',
          fields: {
            summary: 'create the demo user',
            assignee: {
              accountId: '712020:48ca8fc9-3d65-4956-9051-acf82cd28f26',
              displayName: 'Stefane Fivaz',
              emailAddress: 'stefan.fivaz@gmail.com',
              avatarUrls: {
                '48x48':
                  'https://secure.gravatar.com/avatar/b849ec8b33cee3be64f5d9abee4b4845?d=https%3A%2F%2Favatar-management--avatars.us-west-2.prod.public.atl-paas.net%2Finitials%2FSF-6.png',
                '24x24':
                  'https://secure.gravatar.com/avatar/b849ec8b33cee3be64f5d9abee4b4845?d=https%3A%2F%2Favatar-management--avatars.us-west-2.prod.public.atl-paas.net%2Finitials%2FSF-6.png',
                '16x16':
                  'https://secure.gravatar.com/avatar/b849ec8b33cee3be64f5d9abee4b4845?d=https%3A%2F%2Favatar-management--avatars.us-west-2.prod.public.atl-paas.net%2Finitials%2FSF-6.png',
                '32x32':
                  'https://secure.gravatar.com/avatar/b849ec8b33cee3be64f5d9abee4b4845?d=https%3A%2F%2Favatar-management--avatars.us-west-2.prod.public.atl-paas.net%2Finitials%2FSF-6.png',
              },
            },
            status: { id: '10002', name: 'Done', statusCategory: { id: 3, name: 'Done' } },
          },
          estimation: 1,
          changelog: {
            startAt: 0,
            maxResults: 16,
            total: 16,
            histories: [],
          },
          timeSpent: 0.5 * 60 * 60 * 1000,
        },
        {
          id: '10008',
          key: 'SCRUM-8',
          fields: {
            summary: 'Write unit tests to cover edge cases for the "Add to Cart" feature',
            assignee: {
              accountId: '712020:48ca8fc9-3d65-4956-9051-acf82cd28f26',
              displayName: 'Stefane Fivaz',
              emailAddress: 'stefan.fivaz@gmail.com',
              avatarUrls: {
                '48x48':
                  'https://secure.gravatar.com/avatar/b849ec8b33cee3be64f5d9abee4b4845?d=https%3A%2F%2Favatar-management--avatars.us-west-2.prod.public.atl-paas.net%2Finitials%2FSF-6.png',
                '24x24':
                  'https://secure.gravatar.com/avatar/b849ec8b33cee3be64f5d9abee4b4845?d=https%3A%2F%2Favatar-management--avatars.us-west-2.prod.public.atl-paas.net%2Finitials%2FSF-6.png',
                '16x16':
                  'https://secure.gravatar.com/avatar/b849ec8b33cee3be64f5d9abee4b4845?d=https%3A%2F%2Favatar-management--avatars.us-west-2.prod.public.atl-paas.net%2Finitials%2FSF-6.png',
                '32x32':
                  'https://secure.gravatar.com/avatar/b849ec8b33cee3be64f5d9abee4b4845?d=https%3A%2F%2Favatar-management--avatars.us-west-2.prod.public.atl-paas.net%2Finitials%2FSF-6.png',
              },
            },
            status: { id: '10002', name: 'Done', statusCategory: { id: 3, name: 'Done' } },
          },
          estimation: 8,
          changelog: {
            startAt: 0,
            maxResults: 12,
            total: 12,
            histories: [],
          },
          timeSpent: 5 * 60 * 60 * 1000,
        },
      ],
    },
    {
      id: 2,
      state: 'closed',
      name: 'SCRUM Sprint 2',
      startDate: subWeeks(new Date(), 2).toISOString(),
      endDate: subWeeks(new Date(), 1).toISOString(),
      completeDate: subWeeks(new Date(), 1).toISOString(),
      originBoardId: 1,
      estimatedIssues: [
        {
          id: '10009',
          key: 'SCRUM-9',
          fields: {
            summary:
              'Conduct a security audit using tools like OWASP ZAP and address any vulnerabilities found',
            assignee: {
              accountId: '712020:48ca8fc9-3d65-4956-9051-acf82cd28f26',
              displayName: 'Stefane Fivaz',
              emailAddress: 'stefan.fivaz@gmail.com',
              avatarUrls: {
                '48x48':
                  'https://secure.gravatar.com/avatar/b849ec8b33cee3be64f5d9abee4b4845?d=https%3A%2F%2Favatar-management--avatars.us-west-2.prod.public.atl-paas.net%2Finitials%2FSF-6.png',
                '24x24':
                  'https://secure.gravatar.com/avatar/b849ec8b33cee3be64f5d9abee4b4845?d=https%3A%2F%2Favatar-management--avatars.us-west-2.prod.public.atl-paas.net%2Finitials%2FSF-6.png',
                '16x16':
                  'https://secure.gravatar.com/avatar/b849ec8b33cee3be64f5d9abee4b4845?d=https%3A%2F%2Favatar-management--avatars.us-west-2.prod.public.atl-paas.net%2Finitials%2FSF-6.png',
                '32x32':
                  'https://secure.gravatar.com/avatar/b849ec8b33cee3be64f5d9abee4b4845?d=https%3A%2F%2Favatar-management--avatars.us-west-2.prod.public.atl-paas.net%2Finitials%2FSF-6.png',
              },
            },
            status: { id: '10002', name: 'To Do', statusCategory: { id: 2, name: 'To Do' } },
          },
          estimation: 6,
          changelog: {
            startAt: 0,
            maxResults: 14,
            total: 14,
            histories: [],
          },
          timeSpent: 3 * 60 * 60 * 1000,
        },
        {
          id: '10010',
          key: 'SCRUM-10',
          fields: {
            summary: 'Optimize database queries for product search functionality',
            assignee: {
              accountId: '712020:48ca8fc9-3d65-4956-9051-acf82cd28f26',
              displayName: 'Stefane Fivaz',
              emailAddress: 'stefan.fivaz@gmail.com',
              avatarUrls: {
                '48x48':
                  'https://secure.gravatar.com/avatar/b849ec8b33cee3be64f5d9abee4b4845?d=https%3A%2F%2Favatar-management--avatars.us-west-2.prod.public.atl-paas.net%2Finitials%2FSF-6.png',
                '24x24':
                  'https://secure.gravatar.com/avatar/b849ec8b33cee3be64f5d9abee4b4845?d=https%3A%2F%2Favatar-management--avatars.us-west-2.prod.public.atl-paas.net%2Finitials%2FSF-6.png',
                '16x16':
                  'https://secure.gravatar.com/avatar/b849ec8b33cee3be64f5d9abee4b4845?d=https%3A%2F%2Favatar-management--avatars.us-west-2.prod.public.atl-paas.net%2Finitials%2FSF-6.png',
                '32x32':
                  'https://secure.gravatar.com/avatar/b849ec8b33cee3be64f5d9abee4b4845?d=https%3A%2F%2Favatar-management--avatars.us-west-2.prod.public.atl-paas.net%2Finitials%2FSF-6.png',
              },
            },
            status: { id: '10000', name: 'To Do', statusCategory: { id: 2, name: 'To Do' } },
          },
          estimation: 4,
          changelog: {
            startAt: 0,
            maxResults: 14,
            total: 14,
            histories: [],
          },
          timeSpent: 5 * 60 * 60 * 1000,
        },
        {
          id: '10011',
          key: 'SCRUM-11',
          fields: {
            summary:
              'Update the UI design of the checkout process to align with the new branding guidelines',
            assignee: {
              accountId: '712020:48ca8fc9-3d65-4956-9051-acf82cd28f26',
              displayName: 'Stefane Fivaz',
              emailAddress: 'stefan.fivaz@gmail.com',
              avatarUrls: {
                '48x48':
                  'https://secure.gravatar.com/avatar/b849ec8b33cee3be64f5d9abee4b4845?d=https%3A%2F%2Favatar-management--avatars.us-west-2.prod.public.atl-paas.net%2Finitials%2FSF-6.png',
                '24x24':
                  'https://secure.gravatar.com/avatar/b849ec8b33cee3be64f5d9abee4b4845?d=https%3A%2F%2Favatar-management--avatars.us-west-2.prod.public.atl-paas.net%2Finitials%2FSF-6.png',
                '16x16':
                  'https://secure.gravatar.com/avatar/b849ec8b33cee3be64f5d9abee4b4845?d=https%3A%2F%2Favatar-management--avatars.us-west-2.prod.public.atl-paas.net%2Finitials%2FSF-6.png',
                '32x32':
                  'https://secure.gravatar.com/avatar/b849ec8b33cee3be64f5d9abee4b4845?d=https%3A%2F%2Favatar-management--avatars.us-west-2.prod.public.atl-paas.net%2Finitials%2FSF-6.png',
              },
            },
            status: { id: '10000', name: 'To Do', statusCategory: { id: 2, name: 'To Do' } },
          },
          estimation: 5,
          changelog: {
            startAt: 0,
            maxResults: 15,
            total: 15,
            histories: [],
          },
          timeSpent: 0,
        },
        {
          id: '10012',
          key: 'SCRUM-12',
          fields: {
            summary: 'Document RESTful API endpoints for customer account management',
            assignee: {
              accountId: '712020:48ca8fc9-3d65-4956-9051-acf82cd28f26',
              displayName: 'Stefane Fivaz',
              emailAddress: 'stefan.fivaz@gmail.com',
              avatarUrls: {
                '48x48':
                  'https://secure.gravatar.com/avatar/b849ec8b33cee3be64f5d9abee4b4845?d=https%3A%2F%2Favatar-management--avatars.us-west-2.prod.public.atl-paas.net%2Finitials%2FSF-6.png',
                '24x24':
                  'https://secure.gravatar.com/avatar/b849ec8b33cee3be64f5d9abee4b4845?d=https%3A%2F%2Favatar-management--avatars.us-west-2.prod.public.atl-paas.net%2Finitials%2FSF-6.png',
                '16x16':
                  'https://secure.gravatar.com/avatar/b849ec8b33cee3be64f5d9abee4b4845?d=https%3A%2F%2Favatar-management--avatars.us-west-2.prod.public.atl-paas.net%2Finitials%2FSF-6.png',
                '32x32':
                  'https://secure.gravatar.com/avatar/b849ec8b33cee3be64f5d9abee4b4845?d=https%3A%2F%2Favatar-management--avatars.us-west-2.prod.public.atl-paas.net%2Finitials%2FSF-6.png',
              },
            },
            status: { id: '10000', name: 'To Do', statusCategory: { id: 2, name: 'To Do' } },
          },
          estimation: 8,
          changelog: {
            startAt: 0,
            maxResults: 13,
            total: 13,
            histories: [],
          },
          timeSpent: 0,
        },
        {
          id: '10013',
          key: 'SCRUM-13',
          fields: {
            summary: 'Research and prototype integration with a new payment gateway',
            assignee: {
              accountId: '712020:48ca8fc9-3d65-4956-9051-acf82cd28f26',
              displayName: 'Stefane Fivaz',
              emailAddress: 'stefan.fivaz@gmail.com',
              avatarUrls: {
                '48x48':
                  'https://secure.gravatar.com/avatar/b849ec8b33cee3be64f5d9abee4b4845?d=https%3A%2F%2Favatar-management--avatars.us-west-2.prod.public.atl-paas.net%2Finitials%2FSF-6.png',
                '24x24':
                  'https://secure.gravatar.com/avatar/b849ec8b33cee3be64f5d9abee4b4845?d=https%3A%2F%2Favatar-management--avatars.us-west-2.prod.public.atl-paas.net%2Finitials%2FSF-6.png',
                '16x16':
                  'https://secure.gravatar.com/avatar/b849ec8b33cee3be64f5d9abee4b4845?d=https%3A%2F%2Favatar-management--avatars.us-west-2.prod.public.atl-paas.net%2Finitials%2FSF-6.png',
                '32x32':
                  'https://secure.gravatar.com/avatar/b849ec8b33cee3be64f5d9abee4b4845?d=https%3A%2F%2Favatar-management--avatars.us-west-2.prod.public.atl-paas.net%2Finitials%2FSF-6.png',
              },
            },
            status: { id: '10000', name: 'To Do', statusCategory: { id: 2, name: 'To Do' } },
          },
          estimation: 8,
          changelog: {
            startAt: 0,
            maxResults: 13,
            total: 13,
            histories: [],
          },
          timeSpent: 16 * 60 * 60 * 1000,
        },
        {
          id: '10014',
          key: 'SCRUM-14',
          fields: {
            summary: 'Implement two-factor authentication (2FA) using Time-based One-Time Password',
            assignee: {
              accountId: '712020:48ca8fc9-3d65-4956-9051-acf82cd28f26',
              displayName: 'Stefane Fivaz',
              emailAddress: 'stefan.fivaz@gmail.com',
              avatarUrls: {
                '48x48':
                  'https://secure.gravatar.com/avatar/b849ec8b33cee3be64f5d9abee4b4845?d=https%3A%2F%2Favatar-management--avatars.us-west-2.prod.public.atl-paas.net%2Finitials%2FSF-6.png',
                '24x24':
                  'https://secure.gravatar.com/avatar/b849ec8b33cee3be64f5d9abee4b4845?d=https%3A%2F%2Favatar-management--avatars.us-west-2.prod.public.atl-paas.net%2Finitials%2FSF-6.png',
                '16x16':
                  'https://secure.gravatar.com/avatar/b849ec8b33cee3be64f5d9abee4b4845?d=https%3A%2F%2Favatar-management--avatars.us-west-2.prod.public.atl-paas.net%2Finitials%2FSF-6.png',
                '32x32':
                  'https://secure.gravatar.com/avatar/b849ec8b33cee3be64f5d9abee4b4845?d=https%3A%2F%2Favatar-management--avatars.us-west-2.prod.public.atl-paas.net%2Finitials%2FSF-6.png',
              },
            },
            status: { id: '10000', name: 'To Do', statusCategory: { id: 2, name: 'To Do' } },
          },
          estimation: 6,
          changelog: {
            startAt: 0,
            maxResults: 13,
            total: 13,
            histories: [],
          },
          timeSpent: 8 * 60 * 60 * 1000,
        },
      ],
      actualIssues: [
        {
          id: '10009',
          key: 'SCRUM-9',
          fields: {
            summary:
              'Conduct a security audit using tools like OWASP ZAP and address any vulnerabilities found',
            assignee: {
              accountId: '712020:48ca8fc9-3d65-4956-9051-acf82cd28f26',
              displayName: 'Stefane Fivaz',
              emailAddress: 'stefan.fivaz@gmail.com',
              avatarUrls: {
                '48x48':
                  'https://secure.gravatar.com/avatar/b849ec8b33cee3be64f5d9abee4b4845?d=https%3A%2F%2Favatar-management--avatars.us-west-2.prod.public.atl-paas.net%2Finitials%2FSF-6.png',
                '24x24':
                  'https://secure.gravatar.com/avatar/b849ec8b33cee3be64f5d9abee4b4845?d=https%3A%2F%2Favatar-management--avatars.us-west-2.prod.public.atl-paas.net%2Finitials%2FSF-6.png',
                '16x16':
                  'https://secure.gravatar.com/avatar/b849ec8b33cee3be64f5d9abee4b4845?d=https%3A%2F%2Favatar-management--avatars.us-west-2.prod.public.atl-paas.net%2Finitials%2FSF-6.png',
                '32x32':
                  'https://secure.gravatar.com/avatar/b849ec8b33cee3be64f5d9abee4b4845?d=https%3A%2F%2Favatar-management--avatars.us-west-2.prod.public.atl-paas.net%2Finitials%2FSF-6.png',
              },
            },
            status: { id: '10002', name: 'To Do', statusCategory: { id: 2, name: 'To Do' } },
          },
          estimation: 6,
          changelog: {
            startAt: 0,
            maxResults: 14,
            total: 14,
            histories: [],
          },
          timeSpent: 3 * 60 * 60 * 1000,
        },
        {
          id: '10010',
          key: 'SCRUM-10',
          fields: {
            summary: 'Optimize database queries for product search functionality',
            assignee: {
              accountId: '712020:48ca8fc9-3d65-4956-9051-acf82cd28f26',
              displayName: 'Stefane Fivaz',
              emailAddress: 'stefan.fivaz@gmail.com',
              avatarUrls: {
                '48x48':
                  'https://secure.gravatar.com/avatar/b849ec8b33cee3be64f5d9abee4b4845?d=https%3A%2F%2Favatar-management--avatars.us-west-2.prod.public.atl-paas.net%2Finitials%2FSF-6.png',
                '24x24':
                  'https://secure.gravatar.com/avatar/b849ec8b33cee3be64f5d9abee4b4845?d=https%3A%2F%2Favatar-management--avatars.us-west-2.prod.public.atl-paas.net%2Finitials%2FSF-6.png',
                '16x16':
                  'https://secure.gravatar.com/avatar/b849ec8b33cee3be64f5d9abee4b4845?d=https%3A%2F%2Favatar-management--avatars.us-west-2.prod.public.atl-paas.net%2Finitials%2FSF-6.png',
                '32x32':
                  'https://secure.gravatar.com/avatar/b849ec8b33cee3be64f5d9abee4b4845?d=https%3A%2F%2Favatar-management--avatars.us-west-2.prod.public.atl-paas.net%2Finitials%2FSF-6.png',
              },
            },
            status: { id: '10000', name: 'To Do', statusCategory: { id: 2, name: 'To Do' } },
          },
          estimation: 4,
          changelog: {
            startAt: 0,
            maxResults: 14,
            total: 14,
            histories: [],
          },
          timeSpent: 0,
        },
        {
          id: '10013',
          key: 'SCRUM-13',
          fields: {
            summary: 'Research and prototype integration with a new payment gateway',
            assignee: {
              accountId: '712020:48ca8fc9-3d65-4956-9051-acf82cd28f26',
              displayName: 'Stefane Fivaz',
              emailAddress: 'stefan.fivaz@gmail.com',
              avatarUrls: {
                '48x48':
                  'https://secure.gravatar.com/avatar/b849ec8b33cee3be64f5d9abee4b4845?d=https%3A%2F%2Favatar-management--avatars.us-west-2.prod.public.atl-paas.net%2Finitials%2FSF-6.png',
                '24x24':
                  'https://secure.gravatar.com/avatar/b849ec8b33cee3be64f5d9abee4b4845?d=https%3A%2F%2Favatar-management--avatars.us-west-2.prod.public.atl-paas.net%2Finitials%2FSF-6.png',
                '16x16':
                  'https://secure.gravatar.com/avatar/b849ec8b33cee3be64f5d9abee4b4845?d=https%3A%2F%2Favatar-management--avatars.us-west-2.prod.public.atl-paas.net%2Finitials%2FSF-6.png',
                '32x32':
                  'https://secure.gravatar.com/avatar/b849ec8b33cee3be64f5d9abee4b4845?d=https%3A%2F%2Favatar-management--avatars.us-west-2.prod.public.atl-paas.net%2Finitials%2FSF-6.png',
              },
            },
            status: { id: '10000', name: 'To Do', statusCategory: { id: 2, name: 'To Do' } },
          },
          estimation: 8,
          changelog: {
            startAt: 0,
            maxResults: 13,
            total: 13,
            histories: [],
          },
          timeSpent: 16 * 60 * 60 * 1000,
        },
        {
          id: '10014',
          key: 'SCRUM-14',
          fields: {
            summary: 'Implement two-factor authentication (2FA) using Time-based One-Time Password',
            assignee: {
              accountId: '712020:48ca8fc9-3d65-4956-9051-acf82cd28f26',
              displayName: 'Stefane Fivaz',
              emailAddress: 'stefan.fivaz@gmail.com',
              avatarUrls: {
                '48x48':
                  'https://secure.gravatar.com/avatar/b849ec8b33cee3be64f5d9abee4b4845?d=https%3A%2F%2Favatar-management--avatars.us-west-2.prod.public.atl-paas.net%2Finitials%2FSF-6.png',
                '24x24':
                  'https://secure.gravatar.com/avatar/b849ec8b33cee3be64f5d9abee4b4845?d=https%3A%2F%2Favatar-management--avatars.us-west-2.prod.public.atl-paas.net%2Finitials%2FSF-6.png',
                '16x16':
                  'https://secure.gravatar.com/avatar/b849ec8b33cee3be64f5d9abee4b4845?d=https%3A%2F%2Favatar-management--avatars.us-west-2.prod.public.atl-paas.net%2Finitials%2FSF-6.png',
                '32x32':
                  'https://secure.gravatar.com/avatar/b849ec8b33cee3be64f5d9abee4b4845?d=https%3A%2F%2Favatar-management--avatars.us-west-2.prod.public.atl-paas.net%2Finitials%2FSF-6.png',
              },
            },
            status: { id: '10000', name: 'To Do', statusCategory: { id: 2, name: 'To Do' } },
          },
          estimation: 6,
          changelog: {
            startAt: 0,
            maxResults: 13,
            total: 13,
            histories: [],
          },
          timeSpent: 8 * 60 * 60 * 1000,
        },
      ],
    },
    {
      id: 1,
      state: 'closed',
      name: 'SCRUM Sprint 3',
      startDate: subWeeks(new Date(), 1).toISOString(),
      endDate: new Date().toISOString(),
      completeDate: new Date().toISOString(),
      originBoardId: 1,
      estimatedIssues: [
        {
          id: '10011',
          key: 'SCRUM-11',
          fields: {
            summary:
              'Update the UI design of the checkout process to align with the new branding guidelines',
            assignee: {
              accountId: '712020:48ca8fc9-3d65-4956-9051-acf82cd28f26',
              displayName: 'Stefane Fivaz',
              emailAddress: 'stefan.fivaz@gmail.com',
              avatarUrls: {
                '48x48':
                  'https://secure.gravatar.com/avatar/b849ec8b33cee3be64f5d9abee4b4845?d=https%3A%2F%2Favatar-management--avatars.us-west-2.prod.public.atl-paas.net%2Finitials%2FSF-6.png',
                '24x24':
                  'https://secure.gravatar.com/avatar/b849ec8b33cee3be64f5d9abee4b4845?d=https%3A%2F%2Favatar-management--avatars.us-west-2.prod.public.atl-paas.net%2Finitials%2FSF-6.png',
                '16x16':
                  'https://secure.gravatar.com/avatar/b849ec8b33cee3be64f5d9abee4b4845?d=https%3A%2F%2Favatar-management--avatars.us-west-2.prod.public.atl-paas.net%2Finitials%2FSF-6.png',
                '32x32':
                  'https://secure.gravatar.com/avatar/b849ec8b33cee3be64f5d9abee4b4845?d=https%3A%2F%2Favatar-management--avatars.us-west-2.prod.public.atl-paas.net%2Finitials%2FSF-6.png',
              },
            },
            status: { id: '10000', name: 'To Do', statusCategory: { id: 2, name: 'To Do' } },
          },
          estimation: 5,
          changelog: {
            startAt: 0,
            maxResults: 15,
            total: 15,
            histories: [],
          },
          timeSpent: 6 * 60 * 60 * 1000,
        },
        {
          id: '10012',
          key: 'SCRUM-12',
          fields: {
            summary: 'Document RESTful API endpoints for customer account management',
            assignee: {
              accountId: '712020:48ca8fc9-3d65-4956-9051-acf82cd28f26',
              displayName: 'Stefane Fivaz',
              emailAddress: 'stefan.fivaz@gmail.com',
              avatarUrls: {
                '48x48':
                  'https://secure.gravatar.com/avatar/b849ec8b33cee3be64f5d9abee4b4845?d=https%3A%2F%2Favatar-management--avatars.us-west-2.prod.public.atl-paas.net%2Finitials%2FSF-6.png',
                '24x24':
                  'https://secure.gravatar.com/avatar/b849ec8b33cee3be64f5d9abee4b4845?d=https%3A%2F%2Favatar-management--avatars.us-west-2.prod.public.atl-paas.net%2Finitials%2FSF-6.png',
                '16x16':
                  'https://secure.gravatar.com/avatar/b849ec8b33cee3be64f5d9abee4b4845?d=https%3A%2F%2Favatar-management--avatars.us-west-2.prod.public.atl-paas.net%2Finitials%2FSF-6.png',
                '32x32':
                  'https://secure.gravatar.com/avatar/b849ec8b33cee3be64f5d9abee4b4845?d=https%3A%2F%2Favatar-management--avatars.us-west-2.prod.public.atl-paas.net%2Finitials%2FSF-6.png',
              },
            },
            status: { id: '10000', name: 'To Do', statusCategory: { id: 2, name: 'To Do' } },
          },
          estimation: 8,
          changelog: {
            startAt: 0,
            maxResults: 13,
            total: 13,
            histories: [],
          },
          timeSpent: 7 * 60 * 60 * 1000,
        },
        {
          id: '10015',
          key: 'SCRUM-15',
          fields: {
            summary:
              'Optimize image loading and caching strategies to reduce page load times, especially for mobile devices',
            assignee: {
              accountId: '712020:48ca8fc9-3d65-4956-9051-acf82cd28f26',
              displayName: 'Stefane Fivaz',
              emailAddress: 'stefan.fivaz@gmail.com',
              avatarUrls: {
                '48x48':
                  'https://secure.gravatar.com/avatar/b849ec8b33cee3be64f5d9abee4b4845?d=https%3A%2F%2Favatar-management--avatars.us-west-2.prod.public.atl-paas.net%2Finitials%2FSF-6.png',
                '24x24':
                  'https://secure.gravatar.com/avatar/b849ec8b33cee3be64f5d9abee4b4845?d=https%3A%2F%2Favatar-management--avatars.us-west-2.prod.public.atl-paas.net%2Finitials%2FSF-6.png',
                '16x16':
                  'https://secure.gravatar.com/avatar/b849ec8b33cee3be64f5d9abee4b4845?d=https%3A%2F%2Favatar-management--avatars.us-west-2.prod.public.atl-paas.net%2Finitials%2FSF-6.png',
                '32x32':
                  'https://secure.gravatar.com/avatar/b849ec8b33cee3be64f5d9abee4b4845?d=https%3A%2F%2Favatar-management--avatars.us-west-2.prod.public.atl-paas.net%2Finitials%2FSF-6.png',
              },
            },
            status: { id: '10000', name: 'To Do', statusCategory: { id: 2, name: 'To Do' } },
          },
          estimation: 8,
          changelog: {
            startAt: 0,
            maxResults: 13,
            total: 13,
            histories: [],
          },
          timeSpent: 7 * 60 * 60 * 1000,
        },
        {
          id: '10016',
          key: 'SCRUM-16',
          fields: {
            summary:
              'Document deployment procedures for continuous integration and continuous deployment (CI/CD) pipelines using tools like Jenkins or GitLab CI.',
            assignee: {
              accountId: '712020:48ca8fc9-3d65-4956-9051-acf82cd28f26',
              displayName: 'Stefane Fivaz',
              emailAddress: 'stefan.fivaz@gmail.com',
              avatarUrls: {
                '48x48':
                  'https://secure.gravatar.com/avatar/b849ec8b33cee3be64f5d9abee4b4845?d=https%3A%2F%2Favatar-management--avatars.us-west-2.prod.public.atl-paas.net%2Finitials%2FSF-6.png',
                '24x24':
                  'https://secure.gravatar.com/avatar/b849ec8b33cee3be64f5d9abee4b4845?d=https%3A%2F%2Favatar-management--avatars.us-west-2.prod.public.atl-paas.net%2Finitials%2FSF-6.png',
                '16x16':
                  'https://secure.gravatar.com/avatar/b849ec8b33cee3be64f5d9abee4b4845?d=https%3A%2F%2Favatar-management--avatars.us-west-2.prod.public.atl-paas.net%2Finitials%2FSF-6.png',
                '32x32':
                  'https://secure.gravatar.com/avatar/b849ec8b33cee3be64f5d9abee4b4845?d=https%3A%2F%2Favatar-management--avatars.us-west-2.prod.public.atl-paas.net%2Finitials%2FSF-6.png',
              },
            },
            status: { id: '10000', name: 'To Do', statusCategory: { id: 2, name: 'To Do' } },
          },
          estimation: 4,
          changelog: {
            startAt: 0,
            maxResults: 13,
            total: 13,
            histories: [],
          },
          timeSpent: 3 * 60 * 60 * 1000,
        },
        {
          id: '10017',
          key: 'SCRUM-17',
          fields: {
            summary: 'Conduct performance profiling and optimization of the backend services',
            assignee: {
              accountId: '712020:48ca8fc9-3d65-4956-9051-acf82cd28f26',
              displayName: 'Stefane Fivaz',
              emailAddress: 'stefan.fivaz@gmail.com',
              avatarUrls: {
                '48x48':
                  'https://secure.gravatar.com/avatar/b849ec8b33cee3be64f5d9abee4b4845?d=https%3A%2F%2Favatar-management--avatars.us-west-2.prod.public.atl-paas.net%2Finitials%2FSF-6.png',
                '24x24':
                  'https://secure.gravatar.com/avatar/b849ec8b33cee3be64f5d9abee4b4845?d=https%3A%2F%2Favatar-management--avatars.us-west-2.prod.public.atl-paas.net%2Finitials%2FSF-6.png',
                '16x16':
                  'https://secure.gravatar.com/avatar/b849ec8b33cee3be64f5d9abee4b4845?d=https%3A%2F%2Favatar-management--avatars.us-west-2.prod.public.atl-paas.net%2Finitials%2FSF-6.png',
                '32x32':
                  'https://secure.gravatar.com/avatar/b849ec8b33cee3be64f5d9abee4b4845?d=https%3A%2F%2Favatar-management--avatars.us-west-2.prod.public.atl-paas.net%2Finitials%2FSF-6.png',
              },
            },
            status: { id: '10000', name: 'To Do', statusCategory: { id: 2, name: 'To Do' } },
          },
          estimation: 8,
          changelog: {
            startAt: 0,
            maxResults: 13,
            total: 13,
            histories: [],
          },
          timeSpent: 4 * 60 * 60 * 1000,
        },
        {
          id: '10018',
          key: 'SCRUM-18',
          fields: {
            summary: 'Refactor the frontend components to utilize a state management library Redux',
            assignee: {
              accountId: '712020:48ca8fc9-3d65-4956-9051-acf82cd28f26',
              displayName: 'Stefane Fivaz',
              emailAddress: 'stefan.fivaz@gmail.com',
              avatarUrls: {
                '48x48':
                  'https://secure.gravatar.com/avatar/b849ec8b33cee3be64f5d9abee4b4845?d=https%3A%2F%2Favatar-management--avatars.us-west-2.prod.public.atl-paas.net%2Finitials%2FSF-6.png',
                '24x24':
                  'https://secure.gravatar.com/avatar/b849ec8b33cee3be64f5d9abee4b4845?d=https%3A%2F%2Favatar-management--avatars.us-west-2.prod.public.atl-paas.net%2Finitials%2FSF-6.png',
                '16x16':
                  'https://secure.gravatar.com/avatar/b849ec8b33cee3be64f5d9abee4b4845?d=https%3A%2F%2Favatar-management--avatars.us-west-2.prod.public.atl-paas.net%2Finitials%2FSF-6.png',
                '32x32':
                  'https://secure.gravatar.com/avatar/b849ec8b33cee3be64f5d9abee4b4845?d=https%3A%2F%2Favatar-management--avatars.us-west-2.prod.public.atl-paas.net%2Finitials%2FSF-6.png',
              },
            },
            status: { id: '10000', name: 'To Do', statusCategory: { id: 2, name: 'To Do' } },
          },
          estimation: 3,
          changelog: {
            startAt: 0,
            maxResults: 13,
            total: 13,
            histories: [],
          },
          timeSpent: 0 * 60 * 60 * 1000,
        },
      ],
      actualIssues: [
        {
          id: '10011',
          key: 'SCRUM-11',
          fields: {
            summary:
              'Update the UI design of the checkout process to align with the new branding guidelines',
            assignee: {
              accountId: '712020:48ca8fc9-3d65-4956-9051-acf82cd28f26',
              displayName: 'Stefane Fivaz',
              emailAddress: 'stefan.fivaz@gmail.com',
              avatarUrls: {
                '48x48':
                  'https://secure.gravatar.com/avatar/b849ec8b33cee3be64f5d9abee4b4845?d=https%3A%2F%2Favatar-management--avatars.us-west-2.prod.public.atl-paas.net%2Finitials%2FSF-6.png',
                '24x24':
                  'https://secure.gravatar.com/avatar/b849ec8b33cee3be64f5d9abee4b4845?d=https%3A%2F%2Favatar-management--avatars.us-west-2.prod.public.atl-paas.net%2Finitials%2FSF-6.png',
                '16x16':
                  'https://secure.gravatar.com/avatar/b849ec8b33cee3be64f5d9abee4b4845?d=https%3A%2F%2Favatar-management--avatars.us-west-2.prod.public.atl-paas.net%2Finitials%2FSF-6.png',
                '32x32':
                  'https://secure.gravatar.com/avatar/b849ec8b33cee3be64f5d9abee4b4845?d=https%3A%2F%2Favatar-management--avatars.us-west-2.prod.public.atl-paas.net%2Finitials%2FSF-6.png',
              },
            },
            status: { id: '10000', name: 'To Do', statusCategory: { id: 2, name: 'To Do' } },
          },
          estimation: 5,
          changelog: {
            startAt: 0,
            maxResults: 15,
            total: 15,
            histories: [],
          },
          timeSpent: 6 * 60 * 60 * 1000,
        },
        {
          id: '10012',
          key: 'SCRUM-12',
          fields: {
            summary: 'Document RESTful API endpoints for customer account management',
            assignee: {
              accountId: '712020:48ca8fc9-3d65-4956-9051-acf82cd28f26',
              displayName: 'Stefane Fivaz',
              emailAddress: 'stefan.fivaz@gmail.com',
              avatarUrls: {
                '48x48':
                  'https://secure.gravatar.com/avatar/b849ec8b33cee3be64f5d9abee4b4845?d=https%3A%2F%2Favatar-management--avatars.us-west-2.prod.public.atl-paas.net%2Finitials%2FSF-6.png',
                '24x24':
                  'https://secure.gravatar.com/avatar/b849ec8b33cee3be64f5d9abee4b4845?d=https%3A%2F%2Favatar-management--avatars.us-west-2.prod.public.atl-paas.net%2Finitials%2FSF-6.png',
                '16x16':
                  'https://secure.gravatar.com/avatar/b849ec8b33cee3be64f5d9abee4b4845?d=https%3A%2F%2Favatar-management--avatars.us-west-2.prod.public.atl-paas.net%2Finitials%2FSF-6.png',
                '32x32':
                  'https://secure.gravatar.com/avatar/b849ec8b33cee3be64f5d9abee4b4845?d=https%3A%2F%2Favatar-management--avatars.us-west-2.prod.public.atl-paas.net%2Finitials%2FSF-6.png',
              },
            },
            status: { id: '10000', name: 'To Do', statusCategory: { id: 2, name: 'To Do' } },
          },
          estimation: 8,
          changelog: {
            startAt: 0,
            maxResults: 13,
            total: 13,
            histories: [],
          },
          timeSpent: 7 * 60 * 60 * 1000,
        },
        {
          id: '10015',
          key: 'SCRUM-15',
          fields: {
            summary:
              'Optimize image loading and caching strategies to reduce page load times, especially for mobile devices',
            assignee: {
              accountId: '712020:48ca8fc9-3d65-4956-9051-acf82cd28f26',
              displayName: 'Stefane Fivaz',
              emailAddress: 'stefan.fivaz@gmail.com',
              avatarUrls: {
                '48x48':
                  'https://secure.gravatar.com/avatar/b849ec8b33cee3be64f5d9abee4b4845?d=https%3A%2F%2Favatar-management--avatars.us-west-2.prod.public.atl-paas.net%2Finitials%2FSF-6.png',
                '24x24':
                  'https://secure.gravatar.com/avatar/b849ec8b33cee3be64f5d9abee4b4845?d=https%3A%2F%2Favatar-management--avatars.us-west-2.prod.public.atl-paas.net%2Finitials%2FSF-6.png',
                '16x16':
                  'https://secure.gravatar.com/avatar/b849ec8b33cee3be64f5d9abee4b4845?d=https%3A%2F%2Favatar-management--avatars.us-west-2.prod.public.atl-paas.net%2Finitials%2FSF-6.png',
                '32x32':
                  'https://secure.gravatar.com/avatar/b849ec8b33cee3be64f5d9abee4b4845?d=https%3A%2F%2Favatar-management--avatars.us-west-2.prod.public.atl-paas.net%2Finitials%2FSF-6.png',
              },
            },
            status: { id: '10000', name: 'To Do', statusCategory: { id: 2, name: 'To Do' } },
          },
          estimation: 8,
          changelog: {
            startAt: 0,
            maxResults: 13,
            total: 13,
            histories: [],
          },
          timeSpent: 7 * 60 * 60 * 1000,
        },
        {
          id: '10016',
          key: 'SCRUM-16',
          fields: {
            summary:
              'Document deployment procedures for continuous integration and continuous deployment (CI/CD) pipelines using tools like Jenkins or GitLab CI.',
            assignee: {
              accountId: '712020:48ca8fc9-3d65-4956-9051-acf82cd28f26',
              displayName: 'Stefane Fivaz',
              emailAddress: 'stefan.fivaz@gmail.com',
              avatarUrls: {
                '48x48':
                  'https://secure.gravatar.com/avatar/b849ec8b33cee3be64f5d9abee4b4845?d=https%3A%2F%2Favatar-management--avatars.us-west-2.prod.public.atl-paas.net%2Finitials%2FSF-6.png',
                '24x24':
                  'https://secure.gravatar.com/avatar/b849ec8b33cee3be64f5d9abee4b4845?d=https%3A%2F%2Favatar-management--avatars.us-west-2.prod.public.atl-paas.net%2Finitials%2FSF-6.png',
                '16x16':
                  'https://secure.gravatar.com/avatar/b849ec8b33cee3be64f5d9abee4b4845?d=https%3A%2F%2Favatar-management--avatars.us-west-2.prod.public.atl-paas.net%2Finitials%2FSF-6.png',
                '32x32':
                  'https://secure.gravatar.com/avatar/b849ec8b33cee3be64f5d9abee4b4845?d=https%3A%2F%2Favatar-management--avatars.us-west-2.prod.public.atl-paas.net%2Finitials%2FSF-6.png',
              },
            },
            status: { id: '10000', name: 'To Do', statusCategory: { id: 2, name: 'To Do' } },
          },
          estimation: 4,
          changelog: {
            startAt: 0,
            maxResults: 13,
            total: 13,
            histories: [],
          },
          timeSpent: 3 * 60 * 60 * 1000,
        },
        {
          id: '10017',
          key: 'SCRUM-17',
          fields: {
            summary: 'Conduct performance profiling and optimization of the backend services',
            assignee: {
              accountId: '712020:48ca8fc9-3d65-4956-9051-acf82cd28f26',
              displayName: 'Stefane Fivaz',
              emailAddress: 'stefan.fivaz@gmail.com',
              avatarUrls: {
                '48x48':
                  'https://secure.gravatar.com/avatar/b849ec8b33cee3be64f5d9abee4b4845?d=https%3A%2F%2Favatar-management--avatars.us-west-2.prod.public.atl-paas.net%2Finitials%2FSF-6.png',
                '24x24':
                  'https://secure.gravatar.com/avatar/b849ec8b33cee3be64f5d9abee4b4845?d=https%3A%2F%2Favatar-management--avatars.us-west-2.prod.public.atl-paas.net%2Finitials%2FSF-6.png',
                '16x16':
                  'https://secure.gravatar.com/avatar/b849ec8b33cee3be64f5d9abee4b4845?d=https%3A%2F%2Favatar-management--avatars.us-west-2.prod.public.atl-paas.net%2Finitials%2FSF-6.png',
                '32x32':
                  'https://secure.gravatar.com/avatar/b849ec8b33cee3be64f5d9abee4b4845?d=https%3A%2F%2Favatar-management--avatars.us-west-2.prod.public.atl-paas.net%2Finitials%2FSF-6.png',
              },
            },
            status: { id: '10000', name: 'To Do', statusCategory: { id: 2, name: 'To Do' } },
          },
          estimation: 8,
          changelog: {
            startAt: 0,
            maxResults: 13,
            total: 13,
            histories: [],
          },
          timeSpent: 4 * 60 * 60 * 1000,
        },
      ],
    },
  ];

  return (
    <>
      <div className="flex flex-col gap-5">
        <SprintAccuracyChart sprints={sprintsBreakThrough} />

        {sprintsBreakThrough.map((sprint) => (
          <ClosedSprintPanel key={sprint.id} sprint={sprint} />
        ))}
      </div>

      {/*<BoardSelectorServer accessToken={accessToken} cloudId={cloudId} currentBoard={board} />*/}
    </>
  );
}
