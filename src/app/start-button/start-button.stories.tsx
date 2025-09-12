import type { Meta, StoryObj } from '@storybook/nextjs-vite';

import StartButton from './StartButton';

const meta = {
  component: StartButton,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
  argTypes: {},
} satisfies Meta<typeof StartButton>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Primary: Story = {
  args: {},
};
