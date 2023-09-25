import type { Meta, StoryObj } from '@storybook/react';

import { navigation } from '@/components/layout/dashboard-layout-server/dashboard-layout-client/nav-bar.service';
import BannerWithNavigation from './index';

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
      pathname: navigation[3].href,
      query: null,
    },
    linkMessage: 'Go to Settings',
    children: <p>Test</p>,
  },
};
