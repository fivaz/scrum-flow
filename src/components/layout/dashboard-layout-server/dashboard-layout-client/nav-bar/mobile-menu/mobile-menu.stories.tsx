import type { Meta, StoryObj } from '@storybook/nextjs-vite';

import MobileMenu from './MobileMenu';
import { seedSession } from '@/seeds/session';
import { boardPages } from '@/components/layout/dashboard-layout-server/dashboard-layout-client/service';
import { Disclosure } from '@headlessui/react';

const meta = {
  component: MobileMenu,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
  argTypes: {},
} satisfies Meta<typeof MobileMenu>;

export default meta;
type Story = StoryObj<typeof meta>;

function MobileMenuWrapper() {
  return (
    <Disclosure as="div">
      <MobileMenu pathname={boardPages[1].href} session={seedSession} isDemo={false}></MobileMenu>

      <Disclosure.Panel as="ul">
        <li>HTML</li>
        <li>CSS</li>
        <li>JavaScript</li>
      </Disclosure.Panel>
    </Disclosure>
  );
}
export const LoggedIn: Story = {
  args: {
    pathname: boardPages[1].href,
    session: seedSession,
    isDemo: false,
  },
  render: () => <MobileMenuWrapper />,
};
