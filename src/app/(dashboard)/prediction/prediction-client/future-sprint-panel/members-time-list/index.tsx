import { Member } from '@/app/(dashboard)/schedules/calendar/member.service';
import { Schedule } from '@/app/(dashboard)/schedules/calendar/schedule.service';
import { Sprint } from '@/lib/sprint.service';
import { Disclosure } from '@headlessui/react';
import { ChevronUpIcon } from '@heroicons/react/20/solid';
import MemberTimeRow from '@/app/(dashboard)/prediction/prediction-client/future-sprint-panel/members-time-list/member-time-row';
import { useState } from 'react';
import { handleMemberSelect } from '@/app/(dashboard)/schedules/calendar';

interface MembersTimeListProps {
  members: Member[];
  sprint: Sprint;
  schedules: Schedule[];
}

export default function MembersTimeList({ members, sprint, schedules }: MembersTimeListProps) {
  const [selectedMemberIds, setSelectedMemberIds] = useState<string[]>(
    members.map((member) => member.accountId)
  );

  return (
    <Disclosure>
      {({ open }) => (
        <>
          <Disclosure.Button className="flex w-full justify-between rounded-lg py-2 text-left text-sm font-medium focus:outline-none focus-visible:ring focus-visible:ring-opacity-75">
            <div>Members</div>

            <div className="flex gap-5">
              <div>10</div>
              <ChevronUpIcon className={`${open ? 'rotate-180 transform' : ''} h-5 w-5`} />
            </div>
          </Disclosure.Button>
          <Disclosure.Panel className="text-sm text-gray-500">
            <ul className="flex flex-col gap-5">
              {members.map((member) => (
                <MemberTimeRow
                  key={member.accountId}
                  selectedMemberIds={selectedMemberIds}
                  member={member}
                  schedules={schedules}
                  sprint={sprint}
                  handleMemberSelect={(memberId) =>
                    handleMemberSelect(memberId, selectedMemberIds, setSelectedMemberIds)
                  }
                />
              ))}
            </ul>
          </Disclosure.Panel>
        </>
      )}
    </Disclosure>
  );
}
