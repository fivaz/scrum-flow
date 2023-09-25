import BannerWithNavigation from './banner-with-navigation';
import { getSchedules } from '@/app/(dashboard)/schedules/calendar/schedule.service';
import { navigation } from '@/components/layout/dashboard-layout-server/dashboard-layout-client/nav-bar.service';

interface AlertForSchedulesProps {
  accessToken: string;
  cloudId: string;
  searchParams: {
    [key: string]: string | string[] | undefined;
  };
}

export default async function AlertForSchedules({
  accessToken,
  cloudId,
  searchParams,
}: AlertForSchedulesProps) {
  const schedules = await getSchedules(accessToken, cloudId);

  const link = navigation[3];

  if (schedules.length === 0) {
    return (
      <BannerWithNavigation
        path={{ pathname: link.href, query: searchParams }}
        linkMessage={link.name}>
        Allez dans le plan d&apos;horaires et ajoutez les heures de travail des membres de votre
        équipe pour calculer le temps passé sur un ticket.
      </BannerWithNavigation>
    );
  }
}
