import { ReactNode } from 'react';
import DashboardLayoutClient from '@/components/layout/dashboard-layout-server/dashboard-layout-client';
import DemoBanner from '@/components/demo-banner';

export default async function DashboardLayout({ children }: { children: ReactNode }) {
  return (
    <>
      <DemoBanner />
      <DashboardLayoutClient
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
