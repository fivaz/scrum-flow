import type { Meta, StoryObj } from '@storybook/nextjs-vite';

import DashboardLayoutClient from './DashboardLayoutClient';
import { seedSession } from '@/seeds/session';
import { boardPages } from '@/components/layout/dashboard-layout-server/dashboard-layout-client/service';

const meta = {
  component: DashboardLayoutClient,
  parameters: {
    layout: 'fullscreen',
    nextjs: {
      appDirectory: true,
      navigation: {
        pathname: boardPages[3].href,
      },
    },
  },
  tags: ['autodocs'],
} satisfies Meta<typeof DashboardLayoutClient>;

export default meta;
type Story = StoryObj<typeof meta>;

export const LoggedIn: Story = {
  args: {
    session: seedSession,
    children: <p>Test</p>,
  },
};
