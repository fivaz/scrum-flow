'use client';
import { useState } from 'react';
import { Schedule } from '@/lib/schedule.service';
import MembersList from './members-list';
import { Member } from '@/lib/member.service';
import CalendarCore from '@/app/(dashboard)/schedules/calendar/calendar-core';
import {
  handleAddOrEditSchedule,
  handleDeleteSchedule,
  handleMemberSelect,
} from '@/app/(dashboard)/schedules/calendar/service';
import { Session } from 'next-auth';
import dynamic from 'next/dynamic';

const ScheduleForm = dynamic(() => import('./schedule-form'), { ssr: false });
const Modal = dynamic(() => import('../../../../components/modal'), { ssr: false });

interface CalendarProps {
  members: Member[];
  currentSchedules: Schedule[];
  cloudId: string;
  session: Session;
}

export default function Calendar({ members, currentSchedules, cloudId, session }: CalendarProps) {
  const [isFormLoading, setFormLoading] = useState<'delete' | 'save' | null>(null);
  const [schedules, setSchedules] = useState<Schedule[]>(currentSchedules);

  const [selectedMemberIds, setSelectedMemberIds] = useState<string[]>(
    members.map((member) => member.accountId)
  );
  const [showDialog, setShowDialog] = useState(false);
  const [selectedSchedule, setSelectedSchedule] = useState<Schedule | null>(null);

  return (
    <>
      <div className="flex gap-5">
        <div className="w-1/5">
          <MembersList
            members={members}
            selectedMemberIds={selectedMemberIds}
            openForm={() => {
              setSelectedSchedule(null);
              setShowDialog(true);
            }}
            handleMemberSelect={(memberId) =>
              handleMemberSelect(memberId, selectedMemberIds, setSelectedMemberIds)
            }
          />
        </div>
        <div className="w-4/5">
          <CalendarCore
            schedules={schedules}
            members={members}
            selectedMemberIds={selectedMemberIds}
            setSelectedSchedule={setSelectedSchedule}
            setShowDialog={setShowDialog}
          />
        </div>
      </div>
      <Modal isOpen={showDialog} setOpen={() => setShowDialog(false)}>
        <ScheduleForm
          members={members}
          selectedSchedule={selectedSchedule}
          isLoading={isFormLoading}
          onSubmit={(data) =>
            handleAddOrEditSchedule(
              data,
              selectedSchedule?.id,
              setSelectedSchedule,
              setSchedules,
              setShowDialog,
              setFormLoading,
              session,
              cloudId
            )
          }
          onDelete={() =>
            handleDeleteSchedule(
              selectedSchedule?.id,
              setSelectedSchedule,
              setSchedules,
              setShowDialog,
              setFormLoading,
              session,
              cloudId
            )
          }
        />
      </Modal>
    </>
  );
}
