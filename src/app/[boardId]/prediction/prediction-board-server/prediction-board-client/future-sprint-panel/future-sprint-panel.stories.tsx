import type { Meta, StoryObj } from '@storybook/nextjs-vite';

import FutureSprintPanel from './FutureSprintPanel';
import { seedActiveSprint, seedFutureSprint } from '@/seeds/sprint';
import { seedDoneIssues } from '@/seeds/issue';
import { seedMembers } from '@/seeds/member';
import { seedSchedules } from '@/seeds/schedule';

const meta = {
  component: FutureSprintPanel,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
  argTypes: {},
} satisfies Meta<typeof FutureSprintPanel>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Primary: Story = {
  args: {
    sprint: seedActiveSprint,
    issues: seedDoneIssues,
    schedules: seedSchedules,
    members: seedMembers,
  },
};

export const SprintTimeNotSet: Story = {
  args: {
    sprint: seedFutureSprint,
    issues: seedDoneIssues,
    schedules: seedSchedules,
    members: seedMembers,
  },
};
