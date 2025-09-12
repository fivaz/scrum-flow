import { ReactNode, Suspense } from 'react';
import DashboardLayoutServer from '../../components/layout/dashboard-layout-server/DashboardLayoutServer';
import DashboardLayoutFallback from '../../components/layout/dashboard-layout-fallback/DashboardLayoutFallback';

export default async function DashboardLayout({ children }: { children: ReactNode }) {
  return (
    <Suspense fallback={<DashboardLayoutFallback />}>
      <DashboardLayoutServer>{children}</DashboardLayoutServer>
    </Suspense>
  );
}
