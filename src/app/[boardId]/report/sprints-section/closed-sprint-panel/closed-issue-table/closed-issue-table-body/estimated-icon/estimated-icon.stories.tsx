import type { Meta, StoryObj } from '@storybook/nextjs-vite';

import EstimatedIcon from './EstimatedIcon';
import { seedToDoIssues } from '@/seeds/issue';

const meta = {
  component: EstimatedIcon,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
  argTypes: {},
} satisfies Meta<typeof EstimatedIcon>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Primary: Story = {
  args: {
    issue: { ...seedToDoIssues[0], isEstimated: true, isActual: false },
  },
};
