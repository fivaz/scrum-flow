import type { Meta, StoryObj } from '@storybook/react';

import MemberTimeRow from './index';
import { seedMembers } from '@/seeds/member';
import { seedSchedules } from '@/seeds/schedule';
import { seedActiveSprint } from '@/seeds/sprint';

const meta = {
  component: MemberTimeRow,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
  argTypes: {},
} satisfies Meta<typeof MemberTimeRow>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Primary: Story = {
  args: {
    member: seedMembers[0],
    sprint: seedActiveSprint,
    schedules: seedSchedules,
    selectedMemberIds: [],
    handleMemberSelect: () => console.log('member was selected'),
  },
};
