import { Session } from 'next-auth';
import { Disclosure } from '@headlessui/react';
import Link from 'next/link';
import classNames from 'classnames';
import Image from 'next/image';
import {
  boardPages,
  getPageSegment,
  getUrl,
  demoPage,
} from '@/components/layout/dashboard-layout-server/dashboard-layout-client/service';
import { signOutServer } from '@/lib/auth/actions';

interface MobileMenuProps {
  pathname: string;
  session: Session | null;
  isDemo: boolean;
}
// Mobile menu
export default function MobileMenu({ pathname, session, isDemo }: MobileMenuProps) {
  return (
    <>
      <MobileMenuItems pathname={pathname} isDemo={isDemo} />
      <MobileUserInfo session={session} />
    </>
  );
}

interface MobileMenuItemsProps {
  pathname: string;
  isDemo: boolean;
}

function MobileMenuItems({ pathname, isDemo }: MobileMenuItemsProps) {
  const pageSegment = getPageSegment(pathname);

  return (
    <div className="px-2 py-3 space-y-1 sm:px-3">
      {boardPages.map((link) => (
        <Disclosure.Button
          as={Link}
          key={link.href}
          href={isDemo ? `${demoPage}/${link.href}` : getUrl(pathname, link.href)}
          className={classNames(
            pageSegment === link.href
              ? 'bg-gray-900 text-white'
              : 'text-gray-300 hover:bg-gray-700 hover:text-white',
            'block px-3 py-2 rounded-md text-base font-medium'
          )}
          aria-current={pageSegment === link.href ? 'page' : undefined}>
          {link.name}
        </Disclosure.Button>
      ))}
    </div>
  );
}

interface MobileUserInfoProps {
  session: Session | null;
}

function MobileUserInfo({ session }: MobileUserInfoProps) {
  return (
    <div className="pt-4 pb-3 border-t border-gray-700">
      <div className="flex items-center px-5">
        <div className="shrink-0">
          <Image
            className="h-10 w-10 rounded-full"
            src={session?.user?.image || '/default-user-picture.png'}
            height={40}
            width={40}
            alt={`${session?.user?.name} avatar`}
          />
        </div>
        <div className="ml-3">
          <div className="text-base font-medium leading-none text-white">{session?.user?.name}</div>
          <div className="text-sm font-medium leading-none text-gray-400">
            {session?.user?.email}
          </div>
        </div>
      </div>
      <div className="mt-3 space-y-1">
        <form action={signOutServer}>
          <Disclosure.Button
            type="submit"
            className="block px-3 py-2 rounded-md text-base font-medium text-gray-400 hover:text-white hover:bg-gray-700">
            Déconnexion
          </Disclosure.Button>
        </form>
      </div>
    </div>
  );
}
