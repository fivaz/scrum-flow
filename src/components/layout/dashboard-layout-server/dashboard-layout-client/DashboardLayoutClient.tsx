'use client';
import { usePathname } from 'next/navigation';
import { ReactNode } from 'react';
import { Session } from 'next-auth';
import Main from '../../main/Main';
import NavBar from '@/components/layout/dashboard-layout-server/dashboard-layout-client/nav-bar/NavBar';

interface DashboardLayoutClientProps {
  session: Session;
  children: ReactNode;
  isDemo?: boolean;
}

export default function DashboardLayoutClient({
  session,
  children,
  isDemo = false,
}: DashboardLayoutClientProps) {
  const pathname = usePathname();

  return (
    <div className="min-h-full">
      <div className="bg-gray-800">
        <NavBar session={session} pathname={pathname} isDemo={isDemo} />
      </div>
      <Main pathname={pathname}>{children}</Main>
    </div>
  );
}
