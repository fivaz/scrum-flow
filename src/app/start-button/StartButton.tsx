import GoToDashboardButton from '@/app/start-button/go-to-dashboard/GoToDashboardButton';
import LoginButton from '@/app/start-button/login-button/LoginButton';
import { auth } from '@/auth';

interface StartButtonProps {}

export default async function StartButton({}: StartButtonProps) {
  const session = await auth();

  return session ? <GoToDashboardButton /> : <LoginButton />;
}
