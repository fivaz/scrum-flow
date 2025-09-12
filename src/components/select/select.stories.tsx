import type { Meta, StoryObj } from '@storybook/nextjs-vite';

import Select from './Select';
import { seedBoards } from '@/seeds/board';

import SelectItem from '@/components/select/select-item/SelectItem';
import Image from 'next/image';

const meta = {
  component: Select,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
  argTypes: {},
} satisfies Meta<typeof Select>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Primary: Story = {
  args: {
    placeholder: 'Placeholder',
    label: 'Select',
    disabled: false,
    value: seedBoards[0].id,
    onChange: (value) => console.log('new value: ' + value),
    children: (
      <>
        {seedBoards.map((board) => (
          <SelectItem key={board.id} value={board.id}>
            <div className="flex items-center">
              <Image
                src={board.location.avatarURI}
                alt="member"
                className="shrink-0 h-6 w-6 rounded-full"
                width={24}
                height={24}
              />
              <span className={'font-normal ml-3 block truncate'}>{board.name}</span>
            </div>
          </SelectItem>
        ))}
      </>
    ),
  },
};
