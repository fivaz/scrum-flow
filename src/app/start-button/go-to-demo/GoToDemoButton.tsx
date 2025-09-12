import Link from 'next/link';
import LogoMark from '@/components/logo/LogoMark';
import { demoSprintPage } from '@/components/layout/dashboard-layout-server/dashboard-layout-client/service';

interface GoToDemoButtonProps {}

export default function GoToDemoButton({}: GoToDemoButtonProps) {
  return (
    <Link
      href={demoSprintPage}
      className="gap-3 w-full flex items-center justify-center px-8 py-3 border border-transparent text-base font-medium rounded-md text-white bg-indigo-600 hover:bg-indigo-700 md:py-4 md:text-lg md:px-10">
      <LogoMark fill="#ffffff" className="h-8" />
      Commencer Tour Démo
    </Link>
  );
}
