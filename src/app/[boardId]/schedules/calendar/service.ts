import { Dispatch, SetStateAction } from 'react';
import { addSchedule, deleteSchedule, editSchedule, Schedule } from '@/lib/schedule.service';
import { Session } from 'next-auth';
import { getAccessTokenClient } from '@/lib/account';

export function handleMemberSelect(
  memberId: string,
  selectedMemberIds: string[],
  setSelectedMemberIds: Dispatch<SetStateAction<string[]>>
) {
  if (selectedMemberIds.includes(memberId)) {
    setSelectedMemberIds(selectedMemberIds.filter((id) => id !== memberId));
  } else {
    setSelectedMemberIds([...selectedMemberIds, memberId]);
  }
}

export async function handleAddOrEditSchedule(
  schedule: Omit<Schedule, 'id'>,
  selectedScheduleId: string | undefined,
  setSelectedSchedule: Dispatch<SetStateAction<Schedule | null>>,
  setSchedules: Dispatch<SetStateAction<Schedule[]>>,
  setShowDialog: Dispatch<SetStateAction<boolean>>,
  setFormLoading: Dispatch<SetStateAction<'delete' | 'save' | null>>,
  session: Session,
  cloudId: string
) {
  setFormLoading('save');
  const accessToken = await getAccessTokenClient(session);
  if (!accessToken) {
    return;
  }
  if (selectedScheduleId) {
    await handleEditSchedule(schedule, selectedScheduleId, accessToken, cloudId, setSchedules);
  } else {
    await handleAddSchedule(schedule, accessToken, cloudId, setSchedules);
  }
  setSelectedSchedule(null);
  setShowDialog(false);
  setFormLoading(null);
}

async function handleAddSchedule(
  data: Omit<Schedule, 'id'>,
  accessToken: string,
  cloudId: string,
  setSchedules: Dispatch<SetStateAction<Schedule[]>>
) {
  const schedule = await addSchedule(data, accessToken, cloudId);
  setSchedules((previousSchedules) => [...previousSchedules, schedule]);
}

async function handleEditSchedule(
  data: Omit<Schedule, 'id'>,
  id: string,
  accessToken: string,
  cloudId: string,
  setSchedules: Dispatch<SetStateAction<Schedule[]>>
) {
  const editedSchedule = await editSchedule(data, id, accessToken, cloudId);
  setSchedules((schedules) =>
    schedules.map((schedule) => (schedule.id === editedSchedule.id ? editedSchedule : schedule))
  );
}

export async function handleDeleteSchedule(
  selectedScheduleId: string | undefined,
  setSelectedSchedule: Dispatch<SetStateAction<Schedule | null>>,
  setSchedules: Dispatch<SetStateAction<Schedule[]>>,
  setShowDialog: Dispatch<SetStateAction<boolean>>,
  setFormLoading: Dispatch<SetStateAction<'delete' | 'save' | null>>,
  session: Session,
  cloudId: string
) {
  setFormLoading('delete');
  if (selectedScheduleId) {
    const accessToken = await getAccessTokenClient(session);
    if (!accessToken) {
      return;
    }
    await deleteSchedule(selectedScheduleId, accessToken, cloudId);
    setSchedules((schedules) => schedules.filter((schedule) => schedule.id !== selectedScheduleId));
    setShowDialog(false);
    setSelectedSchedule(null);
  }
  setFormLoading(null);
}
