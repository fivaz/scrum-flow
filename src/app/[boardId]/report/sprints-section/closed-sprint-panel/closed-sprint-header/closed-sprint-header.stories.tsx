import type { Meta, StoryObj } from '@storybook/nextjs-vite';

import ClosedSprintHeader from './ClosedSprintHeader';
import { seedClosedSprintBreakThrough } from '@/seeds/sprint';

const meta = {
  component: ClosedSprintHeader,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
  argTypes: {},
} satisfies Meta<typeof ClosedSprintHeader>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Primary: Story = {
  args: {
    sprint: seedClosedSprintBreakThrough,
  },
};
