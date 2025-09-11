import type { Meta, StoryObj } from '@storybook/nextjs-vite';

import PreviousIssueTable from './index';
import { seedDoneIssues } from '@/seeds/issue';
import { seedSession } from '@/seeds/session';

const meta = {
  component: PreviousIssueTable,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
  argTypes: {},
} satisfies Meta<typeof PreviousIssueTable>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Primary: Story = {
  args: {
    issues: seedDoneIssues,
    cloudId: '',
    session: seedSession,
  },
};
