import AlertForSchedules from '@/components/alert-for-schedules-server/alert-for-schedules/AlertForSchedules';
import { getSchedules } from '@/lib/schedule.service';

interface AlertForSchedulesServerProps {
  accessToken: string;
  cloudId: string;
}

export default async function AlertForSchedulesServer({
  accessToken,
  cloudId,
}: AlertForSchedulesServerProps) {
  const schedules = await getSchedules(accessToken, cloudId);

  return <AlertForSchedules schedules={schedules} />;
}
