'use client';
import { formatTimeSpent } from '@/lib/formatters';
import { DoneIssue } from '@/app/[boardId]/previous-issues/previous-issue-table-server/service';
import { format, parseISO } from 'date-fns';
import { useForm } from 'react-hook-form';
import ButtonWithLoading from '@/components/button-with-loading/ButtonWithLoading';
import { useEffect, useState } from 'react';
import EmptyState from '@/components/empty-state/EmptyState';
import { driver } from 'driver.js';
import {
  issueDateExampleId,
  issueExampleId,
  issueTimeSpentExampleId,
  isUnusedCheckboxIssueExampleId,
  isUsedCheckboxIssueExampleId,
  reevaluatePredictionButtonId,
  steps,
} from './steps';
import classNames from 'classnames';

interface DemoPreviousIssueTableProps {
  issues: DoneIssue[];
}

export default function DemoPreviousIssueTable({ issues }: DemoPreviousIssueTableProps) {
  const [isLoading, setLoading] = useState<boolean>(false);

  const { handleSubmit, register, getValues } = useForm<{ issues: DoneIssue[] }>({
    defaultValues: {
      issues,
    },
  });

  useEffect(() => {
    driver({
      showProgress: true,
      steps,
    }).drive();
  }, []);

  function wait(ms: number) {
    return new Promise((resolve) => {
      setTimeout(resolve, ms);
    });
  }

  async function submit() {
    setLoading(true);
    await wait(2000);
    setLoading(false);
  }

  return (
    <form onSubmit={handleSubmit(() => submit())}>
      <ButtonWithLoading
        isLoading={isLoading}
        className={`${reevaluatePredictionButtonId} mb-4`}
        type="submit">
        Réévaluer les précisions
      </ButtonWithLoading>
      <div className="flex flex-col">
        <div className="-my-2 overflow-x-auto sm:-mx-6 lg:-mx-8">
          <div className="py-2 align-middle inline-block min-w-full sm:px-6 lg:px-8">
            <div className="shadow overflow-hidden border-b border-gray-200 sm:rounded-lg">
              <table className="min-w-full divide-y divide-gray-200">
                <thead className="bg-gray-50 uppercase text-gray-500">
                  <tr>
                    <th
                      scope="col"
                      className="w-1/12 px-6 py-3 font-medium text-xs tracking-wider text-left">
                      Utilisé
                    </th>
                    <th
                      scope="col"
                      className="w-2/12 px-6 py-3 font-medium text-xs tracking-wider text-left">
                      Terminé le
                    </th>
                    <th
                      scope="col"
                      className="w-5/12 px-6 py-3 font-medium text-xs tracking-wider text-left">
                      Name
                    </th>
                    <th
                      scope="col"
                      className="w-2/12 px-6 py-3 font-medium text-xs tracking-wider text-center">
                      Estimation
                    </th>
                    <th
                      scope="col"
                      className="w-2/12 px-6 py-3 font-medium text-xs tracking-wider text-right">
                      Temps passé
                    </th>
                  </tr>
                </thead>
                <tbody className="bg-white divide-y divide-gray-200">
                  {issues.map((issue, index) => (
                    <tr
                      key={issue.id}
                      className={classNames(issueExampleId, {
                        [isUnusedCheckboxIssueExampleId]: !getValues(`issues.${index}.isUsed`),
                      })}>
                      <td
                        className={`${isUsedCheckboxIssueExampleId} w-1/12 px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900 capitalize truncate text-left`}>
                        <input
                          id={issue.id}
                          type="checkbox"
                          {...register(`issues.${index}.isUsed`)}
                          className="focus:ring-indigo-500 h-4 w-4 text-indigo-600 border-gray-300 rounded"
                        />
                      </td>
                      <td
                        className={`${issueDateExampleId} w-2/12 px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900 capitalize truncate text-left`}>
                        {format(parseISO(issue.completedDate), 'dd-MM-yyyy')}
                      </td>
                      <td className="max-w-0 w-6/12 px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900 capitalize truncate text-left">
                        {issue.key} - {issue.fields.summary}
                      </td>
                      <td className="w-2/12 px-6 py-4 whitespace-nowrap text-sm text-gray-500 text-center">
                        {issue.estimation || <span className={'text-red-500'}>non estimé</span>}
                      </td>
                      <td className="w-2/12 px-6 py-4 whitespace-nowrap text-sm text-gray-500 text-right">
                        <span className={issueTimeSpentExampleId}>
                          {formatTimeSpent(issue.timeSpent)}
                        </span>
                      </td>
                    </tr>
                  ))}
                  {issues.length === 0 && (
                    <tr>
                      <td colSpan={5}>
                        <div className="p-4">
                          <EmptyState
                            title="Aucune Issue trouvée"
                            description="Vous n'avez pas d'issues dans votre Board"
                          />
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
    </form>
  );
}
