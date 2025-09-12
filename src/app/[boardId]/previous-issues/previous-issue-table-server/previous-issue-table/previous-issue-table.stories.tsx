import type { Meta, StoryObj } from '@storybook/nextjs-vite';

import PreviousIssueTable from './PreviousIssueTable';
import { seedDoneIssues } from '@/seeds/issue';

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
  },
};
