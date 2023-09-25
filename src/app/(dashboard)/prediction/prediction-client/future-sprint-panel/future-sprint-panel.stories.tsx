import type { Meta, StoryObj } from '@storybook/react';

import FutureSprintPanel from './index';
import { seedActiveSprint } from '@/seeds/sprint';
import { seedDoneIssues } from '@/seeds/issue';

const meta = {
  component: FutureSprintPanel,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
  argTypes: {},
} satisfies Meta<typeof FutureSprintPanel>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Primary: Story = {
  args: {
    sprint: seedActiveSprint,
    issues: seedDoneIssues,
  },
};
