import type { Meta, StoryObj } from '@storybook/nextjs-vite';

import NavBar from './NavBar';
import { seedSession } from '@/seeds/session';

const meta = {
  component: NavBar,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
  argTypes: {},
} satisfies Meta<typeof NavBar>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Primary: Story = {
  args: {
    session: seedSession,
    pathname: '',
    isDemo: false,
  },
};
