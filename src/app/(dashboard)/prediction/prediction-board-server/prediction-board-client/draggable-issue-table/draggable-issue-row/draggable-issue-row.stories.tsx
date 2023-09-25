import type { Meta, StoryObj } from '@storybook/react';

import DraggableIssueRow from './index';
import { seedIssues } from '@/seeds/issue';
import { Story } from '@storybook/blocks';
import { HTML5Backend } from 'react-dnd-html5-backend';
import { DndProvider } from 'react-dnd';

const meta = {
  component: DraggableIssueRow,
  parameters: {
    layout: 'fullscreen',
  },
  tags: ['autodocs'],
  argTypes: {},
  decorators: [
    (Story) => (
      <DndProvider backend={HTML5Backend}>
        <table>
          <tbody>
            <Story></Story>
          </tbody>
        </table>
      </DndProvider>
    ),
  ],
} satisfies Meta<typeof DraggableIssueRow>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Primary: Story = {
  args: {
    issue: seedIssues[0],
  },
};
