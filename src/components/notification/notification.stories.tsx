import type { Meta, StoryObj } from '@storybook/react';

import Notification from '.';

const meta = {
  component: Notification,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
  argTypes: {},
} satisfies Meta<typeof Notification>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Primary: Story = {
  args: {
    children: 'Message',
    show: true,
    setShow: () => console.log('closed'),
  },
};
