import Link from 'next/link';
import classNames from 'classnames';
import { getPrivateLinks } from '@/components/layout/dashboard-layout-server/dashboard-layout-client/nav-bar.service';

interface NavLinksProps {
  pathname: string | null;
  searchParams: string | null;
}
export default function NavLinks({ pathname, searchParams }: NavLinksProps) {
  return (
    <div className="hidden md:block">
      <div className="ml-10 flex items-baseline space-x-4">
        {getPrivateLinks().map((item) => (
          <Link
            key={item.href}
            href={{ pathname: item.href, query: searchParams }}
            className={classNames(
              pathname === item.href
                ? 'bg-gray-900 text-white'
                : 'text-gray-300 hover:bg-gray-700 hover:text-white',
              'px-3 py-2 rounded-md text-sm font-medium'
            )}
            aria-current={pathname === item.href ? 'page' : undefined}>
            {item.name}
          </Link>
        ))}
      </div>
    </div>
  );
}
