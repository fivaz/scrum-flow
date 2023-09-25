import { Member } from '@/app/(dashboard)/schedules/calendar/member.service';
import { Schedule } from '@/app/(dashboard)/schedules/calendar/schedule.service';
import { Sprint } from '@/lib/sprint.service';
import { Disclosure } from '@headlessui/react';
import { ChevronUpIcon } from '@heroicons/react/20/solid';
import MemberTimeRow from '@/app/(dashboard)/prediction/prediction-client/future-sprint-panel/members-time-list/member-time-row';
import {
  getTotalTimeAvailable,
  getTimeAvailableByMember,
  formatTimeAvailable,
} from '@/app/(dashboard)/prediction/prediction-client/future-sprint-panel/members-time-list/service';

interface MembersTimeListProps {
  members: Member[];
  sprint: Sprint;
  schedules: Schedule[];
  selectedMemberIds: Member['accountId'][];
  handleMemberSelect: (_memberId: string) => void;
}

export default function MembersTimeList({
  members,
  sprint,
  schedules,
  selectedMemberIds,
  handleMemberSelect,
}: MembersTimeListProps) {
  const timeByMember = getTimeAvailableByMember(sprint, members, schedules);

  const totalTimeAvailable = getTotalTimeAvailable(timeByMember, selectedMemberIds);
  return (
    <Disclosure>
      {({ open }) => (
        <>
          <Disclosure.Button className="flex w-full justify-between rounded-lg py-2 text-left text-sm font-medium focus:outline-none focus-visible:ring focus-visible:ring-opacity-75">
            <div>Équipe</div>

            <div className="flex gap-5">
              <div>
                temps disponible de l&apos;équipe: {formatTimeAvailable(totalTimeAvailable)}
              </div>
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
                  timeAvailable={timeByMember[member.accountId]}
                  handleMemberSelect={handleMemberSelect}
                />
              ))}
            </ul>
          </Disclosure.Panel>
        </>
      )}
    </Disclosure>
  );
}
