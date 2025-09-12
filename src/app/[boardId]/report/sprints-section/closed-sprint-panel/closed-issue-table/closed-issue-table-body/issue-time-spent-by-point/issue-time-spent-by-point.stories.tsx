import type { Meta, StoryObj } from '@storybook/nextjs-vite';

import IssueTimeSpentByPoint from './IssueTimeSpentByPoint';
import { seedToDoIssues } from '@/seeds/issue';

const meta = {
  component: IssueTimeSpentByPoint,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
  argTypes: {},
} satisfies Meta<typeof IssueTimeSpentByPoint>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Primary: Story = {
  args: {
    issue: seedToDoIssues[0],
    sprintTimeByPoint: 50000,
  },
};
