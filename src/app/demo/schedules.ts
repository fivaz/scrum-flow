export const demoSchedules = [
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
