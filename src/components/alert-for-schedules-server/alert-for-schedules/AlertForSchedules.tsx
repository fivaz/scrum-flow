'use client';
import { Schedule } from '@/lib/schedule.service';
import Notification from '@/components/notification/Notification';
import { useState } from 'react';

interface AlertForSchedulesProps {
  schedules: Schedule[];
}

export default function AlertForSchedules({ schedules }: AlertForSchedulesProps) {
  const [show, setShow] = useState<boolean>(schedules.length === 0);

  return (
    <Notification show={show} setShow={setShow}>
      Vous devez aller dans l&apos;onglet &#34;Programme de travail&#34; et ajouter les heures de
      travail des membres de votre équipe pour calculer le temps passé sur un ticket.
    </Notification>
  );
}
