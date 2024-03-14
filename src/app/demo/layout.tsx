import { ReactNode } from 'react';
import DashboardLayoutClient from '@/components/layout/dashboard-layout-server/dashboard-layout-client';

export default async function DashboardLayout({ children }: { children: ReactNode }) {
  return (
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
  );
}
