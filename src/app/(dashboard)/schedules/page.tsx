import { getSchedules } from '@/lib/schedule.service';
import Calendar from '@/app/(dashboard)/schedules/calendar';
import { getMembers } from '@/lib/member.service';
import { getAuthData } from '@/lib/jira.service';
import { UnauthorizedError } from '@/lib/UnauthorizedError';
import Reload from '@/components/error/reload';
import { getServerSession } from 'next-auth/next';
import authOptions from '@/app/api/auth/[...nextauth]/auth-options';

interface ActiveSprintPageProps {
  searchParams: {
    [key: string]: string | string[] | undefined;
    attempt: string | undefined;
  };
}

export default async function SchedulesPage({ searchParams }: ActiveSprintPageProps) {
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
    if (error instanceof UnauthorizedError) {
      return <Reload attempt={searchParams.attempt} />;
    }
  }
}
