import classNames from 'classnames';
import DisableableLink from '@/components/pagination-tab/disableable-link';
import Link from 'next/link';

function getPath(boardId: number, pageSection: string, newPage: number): string {
  const segments = pageSection.split('/');
  segments[2] = `${newPage}`;
  return `/${boardId}/${segments.join('/')}`;
}

interface PaginationTabProps {
  maxResults: number;
  total: number;
  currentPage: number;
  boardId: number;
  pageSection: string;
}

export default function PaginationTab({
  total,
  maxResults,
  currentPage,
  boardId,
  pageSection,
}: PaginationTabProps) {
  const totalPages = Math.ceil(total / maxResults);
  const pageNumbers = Array.from({ length: totalPages }, (_, index) => index + 1);

  return (
    <nav className="flex" aria-label="Page navigation example">
      <ul className="flex items-center -space-x-px h-8 text-sm">
        <li>
          <DisableableLink
            disabled={currentPage <= 1}
            href={getPath(boardId, pageSection, currentPage - 1)}
            className="flex items-center justify-center px-3 h-8 ml-0 leading-tight text-gray-500 bg-white border border-gray-300 rounded-l-lg hover:bg-gray-100 hover:text-gray-700 dark:bg-gray-800 dark:border-gray-700 dark:text-gray-400 dark:hover:bg-gray-700 dark:hover:text-white">
            <span className="sr-only">Previous</span>
            <svg
              className="w-2.5 h-2.5"
              aria-hidden="true"
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 6 10">
              <path
                stroke="currentColor"
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M5 1 1 5l4 4"
              />
            </svg>
          </DisableableLink>
        </li>
        {pageNumbers.map((pageNumber) => (
          <li key={pageNumber}>
            <Link
              href={getPath(boardId, pageSection, pageNumber)}
              aria-current={currentPage === pageNumber ? 'page' : undefined}
              className={classNames(
                'flex items-center justify-center px-3 h-8 border',
                currentPage === pageNumber
                  ? 'z-10 text-indigo-600 border-indigo-300 hover:bg-indigo-200 hover:text-indigo-700 bg-indigo-100'
                  : 'text-gray-500 border-gray-300 hover:bg-gray-100 hover:text-gray-700 bg-white'
              )}>
              {pageNumber}
            </Link>
          </li>
        ))}
        <li>
          <DisableableLink
            disabled={currentPage >= totalPages}
            href={getPath(boardId, pageSection, currentPage + 1)}
            className="flex items-center justify-center px-3 h-8 leading-tight text-gray-500 bg-white border border-gray-300 rounded-r-lg hover:bg-gray-100 hover:text-gray-700 dark:bg-gray-800 dark:border-gray-700 dark:text-gray-400 dark:hover:bg-gray-700 dark:hover:text-white">
            <span className="sr-only">Next</span>
            <svg
              className="w-2.5 h-2.5"
              aria-hidden="true"
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 6 10">
              <path
                stroke="currentColor"
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="m1 9 4-4-4-4"
              />
            </svg>
          </DisableableLink>
        </li>
      </ul>
    </nav>
  );
}
