import type { Meta, StoryObj } from '@storybook/nextjs-vite';

import PredictionBoardClient from './PredictionBoardClient';
import { seedDoingIssues, seedToDoIssues } from '@/seeds/issue';
import { seedActiveSprint } from '@/seeds/sprint';
import { seedSchedules } from '@/seeds/schedule';
import { seedMembers } from '@/seeds/member';
import { seedSession } from '@/seeds/session';

const meta = {
  component: PredictionBoardClient,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
  argTypes: {},
} satisfies Meta<typeof PredictionBoardClient>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Primary: Story = {
  args: {
    sprint: seedActiveSprint,
    backlogIssuesWithPrediction: seedToDoIssues,
    futureSprintIssuesWithPrediction: seedDoingIssues,
    schedules: seedSchedules,
    members: seedMembers,
    cloudId: '',
    session: seedSession,
  },
};
