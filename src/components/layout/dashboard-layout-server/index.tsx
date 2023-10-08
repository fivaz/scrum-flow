import { getServerSession } from 'next-auth/next';
import authOptions from '@/app/api/auth/[...nextauth]/auth-options';
import { ReactNode } from 'react';
import DashboardLayoutClient from '@/components/layout/dashboard-layout-server/dashboard-layout-client';
import { redirect } from 'next/navigation';
import { signInPage } from '@/components/layout/dashboard-layout-server/dashboard-layout-client/service';

interface DashboardLayoutServerProps {
  children: ReactNode;
}

export default async function DashboardLayoutServer({ children }: DashboardLayoutServerProps) {
  const session = await getServerSession(authOptions);

  if (!session) {
    console.error("Unauthorized access detected, you're not connected");
    redirect(`/${signInPage}`);
  }

  return <DashboardLayoutClient session={session}>{children}</DashboardLayoutClient>;
}
