'use server';

import { signOut } from '@/auth';
import { landingPage } from '@/components/layout/dashboard-layout-server/dashboard-layout-client/service';

export async function signOutServer() {
  'use server';
  await signOut({ redirectTo: `/${landingPage}` });
}
