import type { Meta, StoryObj } from '@storybook/nextjs-vite';

import Notification from './Notification';

const meta = {
  component: Notification,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
  argTypes: {},
} satisfies Meta<typeof Notification>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Primary: Story = {
  args: {
    children: 'Message',
    show: true,
    setShow: () => console.log('closed'),
  },
};

export const WithLink: Story = {
  args: {
    children: (
      <>
        Allez dans l&apos;onglet &#34;Programme de travail&#34; et ajoutez les heures de travail des
        membres de votre équipe pour calculer le temps passé sur un ticket.
      </>
    ),
    show: true,
    setShow: () => console.log('closed'),
  },
};
