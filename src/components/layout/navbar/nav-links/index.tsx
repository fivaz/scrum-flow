import Link from 'next/link';
import classNames from 'classnames';
import {
  boardPages,
  getPageSegment,
} from '@/components/layout/dashboard-layout-server/dashboard-layout-client/service';
import type { Route } from 'next';

function getUrl<T extends string>(pathname: string, href: string): Route<T> | URL {
  const segments = pathname.split('/');
  segments[2] = href;
  return segments.join('/') as Route<T>;
}

interface NavLinksProps {
  pathname: string;
}
export default function NavLinks({ pathname }: NavLinksProps) {
  const pageSegment = getPageSegment(pathname);

  return (
    <div className="hidden md:block">
      <div className="ml-10 flex items-baseline space-x-4">
        {boardPages.map((link) => (
          <Link
            key={link.href}
            href={getUrl(pathname, link.href)}
            className={classNames(
              pageSegment === link.href
                ? 'bg-gray-900 text-white'
                : 'text-gray-300 hover:bg-gray-700 hover:text-white',
              'px-3 py-2 rounded-md text-sm font-medium'
            )}
            aria-current={pageSegment === link.href ? 'page' : undefined}>
            {link.name}
          </Link>
        ))}
      </div>
    </div>
  );
}
