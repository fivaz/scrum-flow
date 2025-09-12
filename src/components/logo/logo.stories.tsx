import type { Meta, StoryObj } from '@storybook/nextjs-vite';

import Logo from './LogoMark';

const meta = {
  component: Logo,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
  argTypes: {},
} satisfies Meta<typeof Logo>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Primary: Story = {
  args: {},
};
