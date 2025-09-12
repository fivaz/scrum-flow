import { ReactNode } from 'react';
import DashboardLayoutClient from '@/components/layout/dashboard-layout-server/dashboard-layout-client/DashboardLayoutClient';
import { redirect } from 'next/navigation';
import { signInPage } from '@/components/layout/dashboard-layout-server/dashboard-layout-client/service';
import { auth } from '@/auth';

interface DashboardLayoutServerProps {
  children: ReactNode;
}

export default async function DashboardLayoutServer({ children }: DashboardLayoutServerProps) {
  const session = await auth();

  if (!session) {
    console.error("Unauthorized access detected, you're not connected");
    redirect(`/${signInPage}`);
  }

  return <DashboardLayoutClient session={session}>{children}</DashboardLayoutClient>;
}
