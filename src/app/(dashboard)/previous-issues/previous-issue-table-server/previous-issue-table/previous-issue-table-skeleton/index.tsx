import ButtonWithLoading from '@/components/button-with-loading';

interface PreviousIssueTableSkeletonProps {}

export default function PreviousIssueTableSkeleton({}: PreviousIssueTableSkeletonProps) {
  return (
    <form>
      <ButtonWithLoading isLoading={true} className="mb-4" type="submit">
        Réévaluer les précision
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
                  {[0, 1, 2].map((index) => (
                    <tr key={index}>
                      <td className="w-1/12 px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900 capitalize truncate text-left">
                        <input
                          type="checkbox"
                          className="focus:ring-indigo-500 h-4 w-4 text-indigo-600 border-gray-300 rounded"
                        />
                      </td>
                      <td className="w-2/12 px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900 capitalize truncate text-left">
                        <div className="h-2 bg-gray-200 rounded-full dark:bg-gray-700 w-[100px] mb-2.5" />
                      </td>
                      <td className="max-w-0 w-6/12 px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900 capitalize truncate text-left">
                        <div className="h-2 bg-gray-200 rounded-full dark:bg-gray-700 w-[100px] mb-2.5" />
                      </td>
                      <td className="w-2/12 px-6 py-4 whitespace-nowrap text-sm text-gray-500 text-center">
                        <div className="h-2 bg-gray-200 rounded-full dark:bg-gray-700 w-[100px] mb-2.5" />
                      </td>
                      <td className="w-2/12 px-6 py-4 whitespace-nowrap text-sm text-gray-500 text-right">
                        <div className="h-2 bg-gray-200 rounded-full dark:bg-gray-700 w-[100px] mb-2.5" />
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    </form>
  );
}
