import type { Meta, StoryObj } from '@storybook/nextjs-vite';

import EmptyState from './EmptyState';

const meta = {
  component: EmptyState,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
  argTypes: {},
} satisfies Meta<typeof EmptyState>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Primary: Story = {
  args: {
    title: 'No Project',
    description: "You haven't created a project yet",
  },
};
