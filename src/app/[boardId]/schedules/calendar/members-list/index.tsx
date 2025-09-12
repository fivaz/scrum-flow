import { Member } from '@/lib/member.service';
import ButtonWithLoading from '@/components/button-with-loading/ButtonWithLoading';
import Image from 'next/image';
import { addScheduleButtonId, memberItemId } from '@/app/demo/schedules/steps';

interface DevListProps {
  members: Member[];
  selectedMemberIds: string[];
  handleMemberSelect: (_memberId: string) => void;
  openForm: () => void;
  loading?: boolean;
}

export default function MembersList({
  members,
  selectedMemberIds,
  openForm,
  handleMemberSelect,
  loading = false,
}: DevListProps) {
  return (
    <div className="flex flex-col gap-3">
      <ButtonWithLoading id={addScheduleButtonId} onClick={openForm} disabled={loading}>
        Ajouter programme de travail
      </ButtonWithLoading>
      <h2 className="text-lg font-medium text-gray-900">Membres de l&apos;équipe</h2>
      {members.map((member, index) => (
        <div
          key={member.accountId}
          className="relative flex items-start"
          id={index === 0 ? memberItemId : undefined}>
          <div className="flex items-center gap-3">
            <input
              id={member.accountId}
              type="checkbox"
              checked={selectedMemberIds.includes(member.accountId)}
              onChange={() => handleMemberSelect(member.accountId)}
              className="h-4 w-4 border-gray-300 rounded text-indigo-600 focus:ring-indigo-500"
            />
            <Image
              className="h-8 w-8 rounded-full"
              src={member?.avatarUrls['32x32'] || '/default-user-picture.png'}
              height={40}
              width={40}
              alt={`${member?.displayName} avatar`}
            />
            <label htmlFor={member.accountId} className="text-sm font-medium text-gray-900">
              <div className="text-sm font-medium text-gray-900">{member?.displayName}</div>
            </label>
          </div>
        </div>
      ))}
    </div>
  );
}
