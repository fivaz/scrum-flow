import type { Meta, StoryObj } from '@storybook/nextjs-vite';

import Checkboxes from './DaysCheckboxes';

const meta = {
  component: Checkboxes,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
  argTypes: {},
} satisfies Meta<typeof Checkboxes>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Primary: Story = {
  args: {
    value: ['mo'],
    onChange: (value) => console.log(value),
  },
};
