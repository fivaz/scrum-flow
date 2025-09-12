import type { Meta, StoryObj } from '@storybook/nextjs-vite';

import MemberTimeRow from './MemberTimeRow';
import { seedMembers } from '@/seeds/member';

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
    timeAvailable: 50000,
    selectedMemberIds: [],
    handleMemberSelect: () => console.log('member was selected'),
  },
};
