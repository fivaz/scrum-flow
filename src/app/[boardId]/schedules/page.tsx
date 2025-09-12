import { getSchedules } from '@/lib/schedule.service';
import Calendar from '@/app/[boardId]/schedules/calendar/Calendar';
import { getMembers } from '@/lib/member.service';
import { getAuthDataServer } from '@/lib/jira.service';

export default async function SchedulesPage() {
  const { accessToken, cloudId } = await getAuthDataServer();
  const [members, currentSchedules] = await Promise.all([
    getMembers(accessToken, cloudId),
    getSchedules(accessToken, cloudId),
  ]);

  return <Calendar members={members} currentSchedules={currentSchedules} cloudId={cloudId} />;
}
