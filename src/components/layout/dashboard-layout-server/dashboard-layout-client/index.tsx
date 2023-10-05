'use client';
import { usePathname, useSearchParams } from 'next/navigation';
import { ReactNode, useEffect } from 'react';
import { signIn } from 'next-auth/react';
import { Session } from 'next-auth';
import Main from '../../main';
import { getPrivateLinks } from '@/components/layout/dashboard-layout-server/dashboard-layout-client/nav-bar.service';
import NavBar from '@/components/layout/dashboard-layout-server/dashboard-layout-client/nav-bar';

interface DashboardLayoutClientProps {
  session: Session;
  children: ReactNode;
}
// Navbar component
export default function DashboardLayoutClient({ session, children }: DashboardLayoutClientProps) {
  useEffect(() => {
    if (session?.error === 'RefreshAccessTokenError') {
      // noinspection JSIgnoredPromiseFromCall
      signIn(); // Force sign in to hopefully resolve error
    }
  }, [session]);
  const pathname = usePathname();

  const searchParams = useSearchParams();
  const params = new URLSearchParams(Array.from(searchParams.entries()));
  // when changing page the number of attempts should be refreshed
  params.delete('attempt');

  const pageTitle = getPrivateLinks().find((path) => path.href == pathname)?.name || 'Dashboard';

  return (
    <div className="min-h-full">
      <div className="bg-gray-800">
        <NavBar session={session} pathname={pathname} searchParams={params.toString()} />
      </div>
      <Main pageTitle={pageTitle}>{children}</Main>
    </div>
  );
}
