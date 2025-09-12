import type { Meta, StoryObj } from '@storybook/nextjs-vite';

import NavLinks from './NavLinks';
import { boardPages } from '@/components/layout/dashboard-layout-server/dashboard-layout-client/service';

const meta = {
  component: NavLinks,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
  argTypes: {},
} satisfies Meta<typeof NavLinks>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Home: Story = {
  args: {
    pathname: boardPages[0].href,
    isDemo: false,
  },
};

export const Other: Story = {
  args: {
    pathname: boardPages[1].href,
    isDemo: false,
  },
};
