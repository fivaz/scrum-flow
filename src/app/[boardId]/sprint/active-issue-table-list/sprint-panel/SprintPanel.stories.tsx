import type { Meta, StoryObj } from '@storybook/nextjs-vite';

import SprintPanel from './SprintPanel';

const meta = {
  component: SprintPanel,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
  argTypes: {},
} satisfies Meta<typeof SprintPanel>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Primary: Story = {
  args: {
    sprint: {
      name: 'Scrum 1',
      startDate: new Date().toISOString(),
      endDate: new Date().toISOString(),
    },
  },
};
