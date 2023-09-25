import type { Meta, StoryObj } from '@storybook/react';

import DraggableIssueTable from '.';
import { seedIssues } from '@/seeds/issue';

const meta = {
  component: DraggableIssueTable,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
  argTypes: {},
} satisfies Meta<typeof DraggableIssueTable>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Primary: Story = {
  args: {
    issues: seedIssues,
    label: 'Backlog',
    moveIssue: (id: string, listName: string) => console.log(`id:${id} listName:${listName}`),
  },
};
