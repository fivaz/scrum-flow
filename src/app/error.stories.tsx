import type { Meta, StoryObj } from '@storybook/react';

import ErrorPage from './error';

const meta = {
  component: ErrorPage,
  parameters: {
    layout: 'fullscreen',
  },
  tags: ['autodocs'],
  argTypes: {},
} satisfies Meta<typeof ErrorPage>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Primary: Story = {
  args: {
    error: new Error('Test'),
    reset: () => console.log('reset'),
  },
};
