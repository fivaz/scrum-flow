'use client';
import FullCalendar from '@fullcalendar/react';
import dayGridPlugin from '@fullcalendar/daygrid';
import timeGridPlugin from '@fullcalendar/timegrid';
import interactionPlugin from '@fullcalendar/interaction';

import Loading from '@/components/loading/Loading';
import MembersList from '@/app/[boardId]/schedules/calendar/members-list/MembersList';

export default function ScheduleSkeleton() {
  return (
    <div className="flex gap-5">
      <div className="w-1/5">
        <MembersList
          members={[]}
          selectedMemberIds={[]}
          openForm={() => {}}
          handleMemberSelect={() => {}}
          loading={true}
        />
      </div>
      <div className="w-4/5 relative">
        <FullCalendar
          plugins={[dayGridPlugin, timeGridPlugin, interactionPlugin]}
          initialView="timeGridWeek"
          headerToolbar={{
            left: 'prev,next',
            center: 'title',
            right: 'dayGridMonth,timeGridWeek,timeGridDay',
          }}
          events={() => {}}
          eventClick={() => {}}
        />
        <Loading
          className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2"
          title="Chargement des plans de travail"
        />
      </div>
    </div>
  );
}
