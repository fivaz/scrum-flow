import { Schedule } from '@/app/(dashboard)/schedules/calendar/schedule.service';
import { Member } from '@/app/(dashboard)/schedules/calendar/member.service';
import Image from 'next/image';
import { Sprint } from '@/lib/sprint.service';
import { formatMilliseconds } from '@/lib/formatters';

function getTimeForSprintFormatted(member: Member, sprint: Sprint, schedules: Schedule[]): string {
  return formatMilliseconds(getTimeForSprint(member, sprint, schedules));
}

function getTimeForSprint(member: Member, sprint: Sprint, schedules: Schedule[]): number {
  return 0;
}

interface MemberTimeRowProps {
  member: Member;
  sprint: Sprint;
  schedules: Schedule[];
  selectedMemberIds: string[];
  handleMemberSelect: (_memberId: string) => void;
}

export default function MemberTimeRow({
  member,
  sprint,
  schedules,
  selectedMemberIds,
  handleMemberSelect,
}: MemberTimeRowProps) {
  return (
    <li className="flex justify-between w-full">
      <div className="flex">
        <div className="flex items-center gap-3">
          <input
            type="checkbox"
            id={member.accountId}
            checked={selectedMemberIds.includes(member.accountId)}
            onChange={() => handleMemberSelect(member.accountId)}
            className="h-4 w-4 border-gray-300 rounded text-indigo-600 focus:ring-indigo-500"
          />
          <Image
            className="h-10 w-10 rounded-full"
            src={member?.avatarUrls['24x24'] || 'https://avatar.vercel.sh/leerob'}
            height={40}
            width={40}
            alt={`${member?.displayName} avatar`}
          />
          <label htmlFor={member.accountId} className="text-sm font-medium text-gray-900">
            <div>
              <p className="text-sm font-medium text-gray-900">{member?.displayName}</p>
              <p className="text-sm text-gray-500">{member?.emailAddress}</p>
            </div>
          </label>
        </div>
      </div>
      <div>{getTimeForSprintFormatted(member, sprint, schedules)}</div>
    </li>
  );
}
