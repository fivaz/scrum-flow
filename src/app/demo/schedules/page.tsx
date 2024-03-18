import DemoCalendar from '@/app/demo/schedules/DemoCalendar';

export default async function InitPage() {
  const members = [
    {
      accountId: '123456',
      displayName: 'John Doe',
      emailAddress: 'john.doe@example.com',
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
    {
      accountId: '789012',
      displayName: 'Jane Smith',
      emailAddress: 'jane.smith@example.com',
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
  ];

  const currentSchedules = [
    {
      id: '1',
      memberId: '789012',
      start: null,
      end: null,
      duration: '03:00',
      rrule: {
        freq: 'weekly',
        dtstart: '2024-03-04T09:00:00+01:00',
        until: '2024-04-02',
        byweekday: ['mo', 'th', 'tu', 'fr', 'we'],
      },
    },
    {
      id: '2',
      memberId: '123456',
      start: null,
      end: null,
      duration: '04:00',
      rrule: {
        freq: 'weekly',
        dtstart: '2024-03-17T08:00:00+01:00',
        until: '2024-04-02',
        byweekday: ['mo', 'tu', 'fr', 'we', 'th'],
      },
    },
    {
      id: '3',
      memberId: '123456',
      start: null,
      end: null,
      duration: '04:00',
      rrule: {
        freq: 'weekly',
        dtstart: '2024-03-17T13:00:00+01:00',
        until: '2024-04-02',
        byweekday: ['th', 'tu', 'we', 'sa', 'mo'],
      },
    },
    {
      id: '4',
      memberId: '789012',
      start: null,
      end: null,
      duration: '05:00',
      rrule: {
        freq: 'weekly',
        dtstart: '2024-03-17T13:00:00+01:00',
        until: '2024-04-02',
        byweekday: ['th', 'mo', 'tu', 'fr', 'we'],
      },
    },
  ];

  return <DemoCalendar members={members} currentSchedules={currentSchedules} />;
}
