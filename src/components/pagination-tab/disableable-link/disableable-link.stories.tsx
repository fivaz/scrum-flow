import type { Meta, StoryObj } from '@storybook/nextjs-vite';

import DisableableLink from './DisableableLink';

const meta = {
  component: DisableableLink,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
  argTypes: {},
} satisfies Meta<typeof DisableableLink>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Disabled: Story = {
  args: {
    href: '',
    disabled: true,
    children: 'Disabled',
  },
};

export const Enabled: Story = {
  args: {
    href: '',
    disabled: false,
    children: 'Enabled',
  },
};
