import { getSchedules } from '@/lib/schedule.service';
import Calendar from '@/app/(dashboard)/schedules/calendar';
import { getMembers } from '@/lib/member.service';
import { getAuthData } from '@/lib/jira.service';

interface ActiveSprintPageProps {}

export default async function SchedulesPage({}: ActiveSprintPageProps) {
  const { accessToken, cloudId } = await getAuthData();
  const [members, currentSchedules] = await Promise.all([
    getMembers(accessToken, cloudId),
    getSchedules(accessToken, cloudId),
  ]);

  return (
    <Calendar
      members={members}
      currentSchedules={currentSchedules}
      accessToken={accessToken}
      cloudId={cloudId}
    />
  );
}
