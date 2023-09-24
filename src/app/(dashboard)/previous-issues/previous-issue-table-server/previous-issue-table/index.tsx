import { formatMilliseconds } from '@/lib/formatters';
import { DoneIssue } from '@/app/(dashboard)/previous-issues/previous-issue-table-server/service';
import { format, parseISO } from 'date-fns';

interface PreviousIssueTableProps {
  issues: DoneIssue[];
}

export default function PreviousIssueTable({ issues }: PreviousIssueTableProps) {
  return (
    <div className="flex flex-col">
      <div className="-my-2 overflow-x-auto sm:-mx-6 lg:-mx-8">
        <div className="py-2 align-middle inline-block min-w-full sm:px-6 lg:px-8">
          <div className="shadow overflow-hidden border-b border-gray-200 sm:rounded-lg">
            <table className="min-w-full divide-y divide-gray-200">
              <thead className="bg-gray-50 uppercase text-gray-500">
                <tr>
                  <th
                    scope="col"
                    className="w-2/12 px-6 py-3 font-medium text-xs tracking-wider text-left">
                    Terminé le
                  </th>
                  <th
                    scope="col"
                    className="w-6/12 px-6 py-3 font-medium text-xs tracking-wider text-left">
                    Name
                  </th>
                  <th
                    scope="col"
                    className="w-2/12 px-6 py-3 font-medium text-xs tracking-wider text-center">
                    Estimation (s. points)
                  </th>
                  <th
                    scope="col"
                    className="w-2/12 px-6 py-3 font-medium text-xs tracking-wider text-right">
                    Temps passé
                  </th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {issues.map((issue) => (
                  <tr key={issue.id}>
                    <td className="max-w-0 w-2/12 px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900 capitalize truncate text-left">
                      {format(parseISO(issue.completedDate), 'dd-MM-yyyy')}
                    </td>
                    <td className="max-w-0 w-6/12 px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900 capitalize truncate text-left">
                      {issue.key} - {issue.fields.summary}
                    </td>
                    <td className="w-2/12 px-6 py-4 whitespace-nowrap text-sm text-gray-500 text-center">
                      {issue.estimation || <span className={'text-red-500'}>non estimé</span>}
                    </td>
                    <td className="w-2/12 px-6 py-4 whitespace-nowrap text-sm text-gray-500 text-right">
                      {formatMilliseconds(issue.timeSpent)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}
