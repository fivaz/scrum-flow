import type { Meta, StoryObj } from '@storybook/nextjs-vite';

import SprintAccuracyChartSkeleton from './SprintAccuracyChartSkeleton';

const meta = {
  component: SprintAccuracyChartSkeleton,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
  argTypes: {},
} satisfies Meta<typeof SprintAccuracyChartSkeleton>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Primary: Story = {
  args: {},
};
