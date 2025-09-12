import type { Meta, StoryObj } from '@storybook/nextjs-vite';

import DraggableIssueTable from './DraggableIssueTable';
import { seedIssues } from '@/seeds/issue';
import { DndProvider } from 'react-dnd';
import { HTML5Backend } from 'react-dnd-html5-backend';

const meta = {
  component: DraggableIssueTable,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
  argTypes: {},
  decorators: [
    (Story) => (
      <DndProvider backend={HTML5Backend}>
        <Story></Story>
      </DndProvider>
    ),
  ],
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
