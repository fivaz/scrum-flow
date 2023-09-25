import type { Meta, StoryObj } from '@storybook/react';

import DraggableIssueRow from './index';
import { seedIssues } from '@/seeds/issue';

const meta = {
  component: DraggableIssueRow,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
  argTypes: {},
} satisfies Meta<typeof DraggableIssueRow>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Primary: Story = {
  args: {
    issue: seedIssues[0],
  },
};
