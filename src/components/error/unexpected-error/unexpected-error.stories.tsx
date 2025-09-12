import type { Meta, StoryObj } from '@storybook/nextjs-vite';

import UnexpectedError from './UnexpectedError';

const meta = {
  component: UnexpectedError,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
  argTypes: {},
} satisfies Meta<typeof UnexpectedError>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Primary: Story = {
  args: {},
};
