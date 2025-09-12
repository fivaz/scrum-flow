import type { Meta, StoryObj } from '@storybook/nextjs-vite';

import Reload from './Reload';

const meta = {
  component: Reload,
  parameters: {
    layout: 'centered',
    nextjs: {
      appDirectory: true,
    },
  },
  tags: ['autodocs'],
  argTypes: {},
} satisfies Meta<typeof Reload>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Primary: Story = {
  args: {},
};
