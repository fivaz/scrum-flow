import { getSchedules } from '@/lib/schedule.service';
import Calendar from '@/app/[boardId]/schedules/calendar';
import { getMembers } from '@/lib/member.service';
import { getAuthData } from '@/lib/jira.service';
import Reload from '@/components/error/reload';
import { getServerSession } from 'next-auth/next';
import authOptions from '@/app/api/auth/[...nextauth]/auth-options';

interface ActiveSprintPageProps {
  searchParams: Promise<{
    attempt: string | undefined;
  }>;
  params: Promise<{
    boardId: string | undefined;
  }>;
}

export default async function SchedulesPage(props: ActiveSprintPageProps) {
  const searchParams = await props.searchParams;
  try {
    const session = await getServerSession(authOptions);
    if (!session) {
      return;
    }
    const { accessToken, cloudId } = await getAuthData(session);
    const [members, currentSchedules] = await Promise.all([
      getMembers(accessToken, cloudId),
      getSchedules(accessToken, cloudId),
    ]);

    return (
      <Calendar
        members={members}
        currentSchedules={currentSchedules}
        cloudId={cloudId}
        session={session}
      />
    );
  } catch (error) {
    return <Reload attempt={searchParams.attempt} />;
  }
}
