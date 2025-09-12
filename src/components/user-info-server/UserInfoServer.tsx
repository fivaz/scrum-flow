import UserInfo from '@/components/layout/dashboard-layout-server/dashboard-layout-client/nav-bar/user-info/UserInfo';
import { auth } from '@/auth';

interface UserInfoServerProps {}

export default async function UserInfoServer({}: UserInfoServerProps) {
  const session = await auth();

  return session && <UserInfo session={session} />;
}
