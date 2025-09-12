import { Member } from '@/lib/member.service';
import Image from 'next/image';
import { formatTimeAvailable } from '@/app/[boardId]/prediction/prediction-board-server/prediction-board-client/future-sprint-panel/members-time-list/MembersTimeList';
import { teamItemCheckBoxExampleId } from '@/app/demo/prediction/steps';

interface MemberTimeRowProps {
  member: Member;
  timeAvailable: number;
  selectedMemberIds: string[];
  handleMemberSelect: (_memberId: string) => void;
}

export default function MemberTimeRow({
  member,
  timeAvailable,
  selectedMemberIds,
  handleMemberSelect,
}: MemberTimeRowProps) {
  return (
    <li className="flex justify-between w-full items-center">
      <div className="flex">
        <div className="flex items-center gap-3">
          <input
            type="checkbox"
            id={member.accountId}
            checked={selectedMemberIds.includes(member.accountId)}
            onChange={() => handleMemberSelect(member.accountId)}
            className={`${teamItemCheckBoxExampleId} h-4 w-4 border-gray-300 rounded text-indigo-600 focus:ring-indigo-500`}
          />
          <Image
            className="h-8 w-8 rounded-full"
            src={member?.avatarUrls['32x32'] || '/default-user-picture.png'}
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
      <div>{formatTimeAvailable(timeAvailable)}</div>
    </li>
  );
}
