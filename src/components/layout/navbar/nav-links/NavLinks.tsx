import Link from 'next/link';
import classNames from 'classnames';
import {
  boardPages,
  demoPage,
  getPageSegment,
  getPageWithoutPagination,
  getUrl,
} from '@/components/layout/dashboard-layout-server/dashboard-layout-client/service';

interface NavLinksProps {
  pathname: string;
  isDemo: boolean;
}
export default function NavLinks({ pathname, isDemo }: NavLinksProps) {
  const pageSegment = getPageSegment(pathname);

  return (
    <div className="hidden md:block">
      <div className="ml-10 flex items-baseline space-x-4">
        {boardPages.map(({ id, href, name }) => (
          <Link
            id={id}
            key={href}
            href={isDemo ? `${demoPage}/${href}` : getUrl(pathname, href)}
            className={classNames(
              pageSegment === getPageWithoutPagination(href)
                ? 'bg-gray-900 text-white'
                : 'text-gray-300 hover:bg-gray-700 hover:text-white',
              'px-3 py-2 rounded-md text-sm font-medium'
            )}
            aria-current={pageSegment === href ? 'page' : undefined}>
            {name}
          </Link>
        ))}
      </div>
    </div>
  );
}
