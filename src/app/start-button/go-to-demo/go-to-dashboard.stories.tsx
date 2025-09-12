import type { Meta, StoryObj } from '@storybook/nextjs-vite';

import GoToDemoButton from './GoToDemoButton';

const meta = {
  component: GoToDemoButton,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
  argTypes: {},
} satisfies Meta<typeof GoToDemoButton>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Primary: Story = {
  args: {},
};
