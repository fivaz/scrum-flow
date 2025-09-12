import { IssueWithTimeSpent } from '@/lib/issue/issue.service';
import DraggableIssueRow from '@/app/[boardId]/prediction/prediction-board-server/prediction-board-client/draggable-issue-table/draggable-issue-row/DraggableIssueRow';
import { useDrop } from 'react-dnd';
import { newSprintBoardId } from '@/app/demo/prediction/steps';

interface DraggableIssueTableProps {
  issues: IssueWithTimeSpent[];
  label: string;
  moveIssue: (_id: string, _listName: string) => void;
}

export default function DraggableIssueTable({
  issues,
  label,
  moveIssue,
}: DraggableIssueTableProps) {
  const [, drop] = useDrop(
    () => ({
      accept: 'issue',
      drop: (item: { id: string }) => moveIssue(item.id, label),
    }),
    [moveIssue, label]
  );

  return (
    <div
      id={label === 'Nouveau Sprint' ? newSprintBoardId : undefined}
      className="p-6 border border-gray-200 rounded-lg shadow bg-gray-100">
      {label && <h3 className="text-lg leading-6 font-medium text-gray-900 mb-2">{label}</h3>}
      <div className="flex flex-col">
        <div className="-my-2 overflow-x-auto sm:-mx-6 lg:-mx-8">
          <div className="py-2 align-middle inline-block min-w-full sm:px-6 lg:px-8">
            <div className="shadow overflow-hidden border-b border-gray-200 sm:rounded-lg">
              <table
                ref={(node) => {
                  if (node) {
                    drop(node);
                  }
                }}
                className="min-w-full divide-y divide-gray-200">
                <thead className="bg-gray-50 uppercase text-gray-500">
                  <tr>
                    <th
                      scope="col"
                      className="w-6/12 px-6 py-3 font-medium text-xs tracking-wider text-left">
                      Name
                    </th>
                    <th
                      scope="col"
                      className="w-3/12 px-6 py-3 font-medium text-xs tracking-wider text-center">
                      Estimation
                    </th>
                    <th
                      scope="col"
                      className="w-3/12 px-6 py-3 font-medium text-xs tracking-wider text-right">
                      Temps prévu
                    </th>
                  </tr>
                </thead>
                <tbody className="min-h-12 bg-white divide-y divide-gray-200">
                  {issues.map((issue) => (
                    <DraggableIssueRow key={issue.id} issue={issue} />
                  ))}
                  {issues.length === 0 && (
                    <tr>
                      <td colSpan={3}>
                        <div className="m-1 border-2 border-gray-300 border-dashed rounded-lg p-4 text-center hover:border-gray-400 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500">
                          <div className="text-sm font-medium text-gray-900">
                            Déposer une issue ici pour la déplacer
                          </div>
                        </div>
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
