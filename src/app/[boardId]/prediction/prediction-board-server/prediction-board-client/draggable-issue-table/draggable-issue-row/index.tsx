import { formatTimeSpent } from '@/lib/formatters';
import { IssueWithTimeSpent } from '@/lib/issue/issue.service';
import { useDrag } from 'react-dnd';
import { issuePredictedTimeExampleId } from '@/app/demo/prediction/steps';

interface DraggableIssueRowProps {
  issue: IssueWithTimeSpent;
}

export default function DraggableIssueRow({ issue }: DraggableIssueRowProps) {
  const [{ isDragging }, drag] = useDrag({
    type: 'issue',
    item: { id: issue.id },
    collect: (monitor) => {
      const isDragging = monitor.isDragging();
      return { isDragging };
    },
  });

  return (
    <tr
      ref={(node) => {
        if (node) {
          drag(node);
        }
      }}
      style={{ opacity: isDragging ? 0.5 : 1, cursor: 'move' }}>
      <td className="max-w-0 w-6/12 px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900 capitalize truncate text-left">
        {issue.key} - {issue.fields.summary}
      </td>
      <td className="w-3/12 px-6 py-4 whitespace-nowrap text-sm text-gray-500 text-center">
        {issue.estimation || <span className={'text-red-500'}>non estimé</span>}
      </td>
      <td className="w-3/12 px-6 py-4 whitespace-nowrap text-sm text-gray-500 text-right">
        <span className={issuePredictedTimeExampleId}>{formatTimeSpent(issue.timeSpent)}</span>
      </td>
    </tr>
  );
}
