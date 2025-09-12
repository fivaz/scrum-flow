import type { Meta, StoryObj } from '@storybook/nextjs-vite';

import AccuracyIcon from './SprintAccuracyIcon';

const meta = {
  component: AccuracyIcon,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
  argTypes: {},
} satisfies Meta<typeof AccuracyIcon>;

export default meta;
type Story = StoryObj<typeof meta>;

export const OverEstimated: Story = {
  args: {
    estimated: 50,
    actual: 10,
    id: 1,
  },
};

export const UnderEstimated: Story = {
  args: {
    estimated: 10,
    actual: 50,
    id: 2,
  },
};

export const Perfect: Story = {
  args: {
    estimated: 50,
    actual: 50,
    id: 3,
  },
};
