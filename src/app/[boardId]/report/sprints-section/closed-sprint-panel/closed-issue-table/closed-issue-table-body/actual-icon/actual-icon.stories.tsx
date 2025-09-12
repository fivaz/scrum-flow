import type { Meta, StoryObj } from '@storybook/nextjs-vite';

import ActualIcon from './ActualIcon';
import { seedToDoIssues } from '@/seeds/issue';

const meta = {
  component: ActualIcon,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
  argTypes: {},
} satisfies Meta<typeof ActualIcon>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Primary: Story = {
  args: {
    issue: { ...seedToDoIssues[0], isEstimated: true, isActual: false },
  },
};
