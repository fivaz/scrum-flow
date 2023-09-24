import type { Meta, StoryObj } from '@storybook/react';

import PredictionClient from './index';
import { seedDoingIssues, seedToDoIssues } from '@/seeds/issue';

const meta = {
  component: PredictionClient,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
  argTypes: {},
} satisfies Meta<typeof PredictionClient>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Primary: Story = {
  args: {
    backlogIssuesWithPrediction: seedToDoIssues,
    futureSprintIssuesWithPrediction: seedDoingIssues,
  },
};
