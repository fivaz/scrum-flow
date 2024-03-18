import DemoCalendar from '@/app/demo/schedules/DemoCalendar';
import { demoMembers } from '@/app/demo/lib/members';
import { demoSchedules } from '@/app/demo/lib/schedules';

export default async function InitPage() {
  return <DemoCalendar members={demoMembers} currentSchedules={demoSchedules} />;
}
