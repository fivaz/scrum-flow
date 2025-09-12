import { Disclosure } from '@headlessui/react';
import NavBarLogo from '../../../navbar/logo/NavBarLogo';
import NavLinks from '../../../navbar/nav-links/NavLinks';
import MobileMenuButton from '../../../navbar/mobile-menu-button/MobileMenuButton';
import { Session } from 'next-auth';
import UserInfo from '@/components/layout/dashboard-layout-server/dashboard-layout-client/nav-bar/user-info/UserInfo';
import MobileMenu from '@/components/layout/dashboard-layout-server/dashboard-layout-client/nav-bar/mobile-menu/MobileMenu';

interface NavBarCoreProps {
  pathname: string;
  session: Session;
  isDemo: boolean;
}

export default function NavBar({ session, pathname, isDemo }: NavBarCoreProps) {
  return (
    <Disclosure as="nav" className="bg-gray-800">
      {({ open }) => (
        <>
          <div className="max-w-7xl mx-auto sm:px-6 lg:px-8">
            <div className="border-b border-gray-700">
              <div className="flex items-center justify-between h-16 px-4 sm:px-0">
                <div className="flex items-center">
                  <NavBarLogo />
                  <NavLinks pathname={pathname} isDemo={isDemo} />
                </div>

                <div className="hidden md:block">
                  <UserInfo session={session} />
                </div>

                <div className="-mr-2 flex md:hidden">
                  <Disclosure.Button className="bg-gray-800 inline-flex items-center justify-center p-2 rounded-md text-gray-400 hover:text-white hover:bg-gray-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-gray-800 focus:ring-white">
                    <MobileMenuButton open={open} />
                  </Disclosure.Button>
                </div>
              </div>
            </div>
          </div>

          <Disclosure.Panel className="border-b border-gray-700 md:hidden">
            <MobileMenu pathname={pathname} session={session} isDemo={isDemo} />
          </Disclosure.Panel>
        </>
      )}
    </Disclosure>
  );
}
