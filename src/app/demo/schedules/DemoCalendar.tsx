'use client';
import { useState, useEffect } from 'react';
import { Schedule, ScheduleSchema } from '@/lib/schedule.service';
import { Member } from '@/lib/member.service';
import CalendarCore from '@/app/[boardId]/schedules/calendar/calendar-core/CalendarCore';
import { handleMemberSelect } from '@/app/[boardId]/schedules/calendar/service';
import MembersList from '@/app/[boardId]/schedules/calendar/members-list/MembersList';
import ScheduleForm from '@/app/[boardId]/schedules/calendar/schedule-form/ScheduleForm';
import Modal from '@/components/modal/Modal';
import { validateData } from '@/lib/jira.service';
import { z } from 'zod';
import { driver } from 'driver.js';
import { steps } from './steps';

interface DemoCalendarProps {
  members: Member[];
  currentSchedules: Schedule[];
}

export default function DemoCalendar({ members, currentSchedules }: DemoCalendarProps) {
  const [isFormLoading, setFormLoading] = useState<'delete' | 'save' | null>(null);
  const [schedules, setSchedules] = useState<Schedule[]>([]);

  const [selectedMemberIds, setSelectedMemberIds] = useState<string[]>(
    members.map((member) => member.accountId)
  );
  const [showDialog, setShowDialog] = useState(false);
  const [selectedSchedule, setSelectedSchedule] = useState<Schedule | null>(null);

  useEffect(() => {
    driver({
      showProgress: true,
      steps,
    }).drive();
  }, []);

  useEffect(() => {
    try {
      const storedData = JSON.parse(localStorage.getItem('schedules') as string);

      const validatedData = validateData(z.array(ScheduleSchema), storedData);

      if (validatedData) {
        setSchedules(validatedData);
      }
    } catch (error) {
      setSchedules(currentSchedules);
    }
  }, [currentSchedules]);

  useEffect(() => {
    if (schedules.length) {
      localStorage.setItem('schedules', JSON.stringify(schedules));
    }
  }, [schedules]);

  function handleAddOrEditSchedule(data: Omit<Schedule, 'id'>) {
    {
      setFormLoading('save');
      if (selectedSchedule?.id) {
        setSchedules((schedules) =>
          schedules.map((item) => {
            if (item.id === selectedSchedule.id) {
              return { ...item, ...data } as Schedule;
            }
            return item;
          })
        );
      } else {
        setSchedules((schedules) => [
          ...schedules,
          { id: Math.random().toString(), ...data } as Schedule,
        ]);
      }
      setSelectedSchedule(null);
      setShowDialog(false);
      setFormLoading(null);
    }
  }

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
          onSubmit={async (data) => handleAddOrEditSchedule(data)}
          onDelete={async () => {
            setFormLoading('delete');
            if (selectedSchedule?.id) {
              setSchedules((schedules) =>
                schedules.filter((schedule) => schedule.id !== selectedSchedule?.id)
              );
              setShowDialog(false);
              setSelectedSchedule(null);
            }
            setFormLoading(null);
          }}
        />
      </Modal>
    </>
  );
}
