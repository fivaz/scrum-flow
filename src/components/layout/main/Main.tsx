import { ReactNode } from 'react';
import {
  boardPages,
  getPageSegment,
  getPageWithoutPagination,
} from '@/components/layout/dashboard-layout-server/dashboard-layout-client/service';
import { pageTitleId } from '@/app/demo/lib/steps';

function getPageTitle(pathname: string) {
  const pageSegment = getPageSegment(pathname);
  return (
    boardPages.find((link) => getPageWithoutPagination(link.href) == pageSegment)?.name ||
    'Dashboard'
  );
}

interface MainProps {
  pathname: string;
  children: ReactNode;
}

export default function Main({ pathname, children }: MainProps) {
  return (
    <div className="relative">
      <div className="bg-gray-800 pb-32">
        <header className="py-10">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h1 id={pageTitleId} className="text-3xl font-bold text-white">
              {getPageTitle(pathname)}
            </h1>
          </div>
        </header>
      </div>

      <main className="-mt-32">
        <div className="max-w-7xl mx-auto pb-12 px-4 sm:px-6 lg:px-8">
          <div className="bg-white rounded-lg shadow px-5 py-6 sm:px-6">{children}</div>
        </div>
      </main>
    </div>
  );
}
