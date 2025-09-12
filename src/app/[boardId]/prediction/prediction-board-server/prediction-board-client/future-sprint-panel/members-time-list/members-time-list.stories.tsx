import type { Meta, StoryObj } from '@storybook/nextjs-vite';

import MembersTimeList from './MembersTimeList';
import { seedMembers } from '@/seeds/member';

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
    timeByMember: {},
    totalAvailableTime: 50000,
    selectedMemberIds: [],
    handleMemberSelect: () => console.log('checked'),
  },
};
