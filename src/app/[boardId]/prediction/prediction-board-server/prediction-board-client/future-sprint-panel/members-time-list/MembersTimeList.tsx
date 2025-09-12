import { Member } from '@/lib/member.service';
import { Disclosure } from '@headlessui/react';
import { ChevronUpIcon } from '@heroicons/react/20/solid';
import MemberTimeRow from '@/app/[boardId]/prediction/prediction-board-server/prediction-board-client/future-sprint-panel/members-time-list/member-time-row/MemberTimeRow';

import { ReactNode } from 'react';
import { formatMilliseconds } from '@/lib/formatters';
import { teamTimeId } from '@/app/demo/prediction/steps';

export function formatTimeAvailable(time: number): ReactNode {
  if (time < 0) {
    return <span className="text-red-500">non définie</span>;
  }

  return formatMilliseconds(time);
}

interface MembersTimeListProps {
  members: Member[];
  selectedMemberIds: Member['accountId'][];
  handleMemberSelect: (_memberId: string) => void;
  timeByMember: Record<Member['accountId'], number>;
  totalAvailableTime: number;
}

export default function MembersTimeList({
  members,
  selectedMemberIds,
  handleMemberSelect,
  timeByMember,
  totalAvailableTime,
}: MembersTimeListProps) {
  return (
    <Disclosure defaultOpen={true}>
      {({ open }) => (
        <div>
          <Disclosure.Button className="flex w-full justify-between items-center rounded-lg bg-gray-100 px-4 py-2 text-left text-sm font-medium text-gray-900 hover:bg-gray-200 focus:outline-none focus-visible:ring focus-visible:ring-gray-500 focus-visible:ring-opacity-75">
            <h3 className="text-lg leading-6 font-medium text-gray-700">Équipe</h3>

            <div className="flex gap-5">
              <div id={teamTimeId}>
                temps disponible de l&apos;équipe: {formatTimeAvailable(totalAvailableTime)}
              </div>
              <ChevronUpIcon className={`${open ? 'rotate-180 transform' : ''} h-5 w-5`} />
            </div>
          </Disclosure.Button>
          <Disclosure.Panel className="text-sm text-gray-500 px-4 py-2">
            <ul className="flex flex-col gap-3">
              {members.map((member) => (
                <MemberTimeRow
                  key={member.accountId}
                  selectedMemberIds={selectedMemberIds}
                  member={member}
                  timeAvailable={timeByMember[member.accountId]}
                  handleMemberSelect={handleMemberSelect}
                />
              ))}
            </ul>
          </Disclosure.Panel>
        </div>
      )}
    </Disclosure>
  );
}
