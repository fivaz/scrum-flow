import { signIn } from '@/auth';
import Image from 'next/image';
import { initPage } from '@/components/layout/dashboard-layout-server/dashboard-layout-client/service';

interface LoginButtonProps {}

export default function LoginButton({}: LoginButtonProps) {
  return (
    <form
      action={async () => {
        'use server';
        await signIn('atlassian', { redirectTo: `/${initPage}` });
      }}>
      <button
        type="submit"
        className="gap-3 w-full flex items-center justify-center px-8 py-3 border border-transparent text-base font-medium rounded-md text-white bg-indigo-600 hover:bg-indigo-700 md:py-4 md:text-lg md:px-10">
        <Image
          src="/mark-gradient-white-atlassian.svg"
          alt="atlassian logo"
          width={32}
          height={32}
        />
        Se connecter avec Jira
      </button>
    </form>
  );
}
