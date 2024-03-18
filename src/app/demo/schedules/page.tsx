import DemoCalendar from '@/app/demo/schedules/DemoCalendar';
import { demoMembers } from '@/app/demo/members';
import { demoSchedules } from '@/app/demo/schedules';

export default async function InitPage() {
  return <DemoCalendar members={demoMembers} currentSchedules={demoSchedules} />;
}
