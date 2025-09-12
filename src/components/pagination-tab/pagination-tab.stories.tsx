import type { Meta, StoryObj } from '@storybook/nextjs-vite';

import PaginationTab from './PaginationTab';

const meta = {
  component: PaginationTab,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
  argTypes: {},
} satisfies Meta<typeof PaginationTab>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Primary: Story = {
  args: {
    total: 46,
    maxResults: 5,
    currentPage: 1,
    boardId: 1,
    pageSection: 'previous-issues',
  },
};
