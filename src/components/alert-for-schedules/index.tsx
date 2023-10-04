'use client';
import { getSchedules } from '@/lib/schedule.service';
import Notification from '@/components/notification';
import { useEffect, useState } from 'react';
import { useSession } from 'next-auth/react';

interface AlertForSchedulesProps {
  cloudId: string;
}

export default function AlertForSchedules({ cloudId }: AlertForSchedulesProps) {
  const { data: session } = useSession();
  useEffect(() => {
    if (session?.access_token) {
      getSchedules(session.access_token, cloudId).then((schedules) => {
        if (schedules.length === 0) {
          setShow(true);
        }
      });
    }
  }, [cloudId, session?.access_token]);

  const [show, setShow] = useState<boolean>(false);

  return (
    <Notification show={show} setShow={setShow}>
      Vous devez aller dans le plan d&apos;horaires et ajouter les heures de travail des membres de
      votre équipe pour calculer le temps passé sur un ticket.
    </Notification>
  );
}
