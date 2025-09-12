import type { Meta, StoryObj } from '@storybook/nextjs-vite';

import { boardPages } from '@/components/layout/dashboard-layout-server/dashboard-layout-client/service';
import BannerWithNavigation from './BannerWithNavigation';

const meta = {
  component: BannerWithNavigation,
  parameters: {
    layout: 'centered',
    nextjs: {
      appDirectory: true,
    },
  },
  tags: ['autodocs'],
  argTypes: {},
} satisfies Meta<typeof BannerWithNavigation>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Primary: Story = {
  args: {
    path: {
      pathname: boardPages[3].href,
      query: null,
    },
    linkMessage: 'Go to Settings',
    children: <p>Test</p>,
  },
};
