import type { Meta, StoryObj } from '@storybook/nextjs-vite';

import PredictionBoardSkeleton from './PredictionBoardSkeleton';

const meta = {
  component: PredictionBoardSkeleton,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
  argTypes: {},
} satisfies Meta<typeof PredictionBoardSkeleton>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Primary: Story = {
  args: {},
};
