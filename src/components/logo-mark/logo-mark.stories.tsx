import type { Meta, StoryObj } from '@storybook/nextjs-vite';

import LogoMark from './LogoType';

const meta = {
  component: LogoMark,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
  argTypes: {},
} satisfies Meta<typeof LogoMark>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Primary: Story = {
  args: {},
};
