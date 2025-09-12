import type { Meta, StoryObj } from '@storybook/nextjs-vite';

import PreviousIssueTableSkeleton from './PreviousIssueTableSkeleton';

const meta = {
  component: PreviousIssueTableSkeleton,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
  argTypes: {},
} satisfies Meta<typeof PreviousIssueTableSkeleton>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Primary: Story = {
  args: {},
};
