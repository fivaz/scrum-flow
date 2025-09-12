import type { Meta, StoryObj } from '@storybook/nextjs-vite';

import LoginButton from './LoginButton';

const meta = {
  component: LoginButton,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
  argTypes: {},
} satisfies Meta<typeof LoginButton>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Primary: Story = {
  args: {},
};
