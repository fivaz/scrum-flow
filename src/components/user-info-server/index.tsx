import authOptions from '@/app/api/auth/[...nextauth]/auth-options';
import UserInfo from '@/components/layout/dashboard-layout-server/dashboard-layout-client/nav-bar/user-info';
import { getServerSession } from 'next-auth/next';

interface UserInfoServerProps {}

export default async function UserInfoServer({}: UserInfoServerProps) {
  const session = await getServerSession(authOptions);

  return (
    <div>
      <UserInfo session={session} />
    </div>
  );
}
