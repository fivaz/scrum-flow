import type { Meta, StoryObj } from '@storybook/react';

import MembersTimeList from './index';
import { seedMembers } from '@/seeds/member';
import { seedActiveSprint } from '@/seeds/sprint';
import { seedSchedules } from '@/seeds/schedule';

const meta = {
  component: MembersTimeList,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
  argTypes: {},
} satisfies Meta<typeof MembersTimeList>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Primary: Story = {
  args: {
    members: seedMembers,
    sprint: seedActiveSprint,
    schedules: seedSchedules,
    selectedMemberIds: [],
    handleMemberSelect: () => console.log('checked'),
  },
};
