import { ReactNode } from 'react';
import DashboardLayoutClient from '@/components/layout/dashboard-layout-server/dashboard-layout-client';
import DemoBanner from '@/components/demo-banner';
import 'shepherd.js/dist/css/shepherd.css';
import 'driver.js/dist/driver.css';

export default async function DemoDashboardLayout({ children }: { children: ReactNode }) {
  return (
    <>
      <DemoBanner />

      <DashboardLayoutClient
        isDemo={true}
        session={{
          user: {
            id: '',
            image: '',
            name: 'Demo user',
          },
          expires: '',
        }}>
        {children}
      </DashboardLayoutClient>
    </>
  );
}
