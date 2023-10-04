import type { Meta, StoryObj } from '@storybook/react';

import Notification from '.';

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
        Allez dans le plan d&apos;horaires et ajoutez les heures de travail des membres de votre
        équipe pour calculer le temps passé sur un ticket.
      </>
    ),
    show: true,
    setShow: () => console.log('closed'),
  },
};
