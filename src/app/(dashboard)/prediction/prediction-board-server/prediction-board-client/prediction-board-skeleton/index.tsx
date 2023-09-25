import { ChevronUpIcon } from '@heroicons/react/20/solid';

interface PredictionBoardSkeletonProps {}

export default function PredictionBoardSkeleton({}: PredictionBoardSkeletonProps) {
  return (
    <div className="flex flex-col gap-5">
      <div className="flex justify-between items-center">
        <div>
          <h3 className="flex gap-2 items-center text-lg leading-6 font-medium text-gray-700 mb-2">
            <span>Sprint :</span>
            <div className="h-3 bg-gray-200 rounded-full dark:bg-gray-700 w-[230px]" />
          </h3>
          <div className="text-sm text-gray-500">
            <div className="flex gap-2 items-center">
              <span>Début :</span>
              <div className="h-2 bg-gray-200 rounded-full dark:bg-gray-700 w-[150px]" />
            </div>
            <div className="flex gap-2 items-center">
              <span>Fin :</span>
              <div className="h-2 bg-gray-200 rounded-full dark:bg-gray-700 w-[150px]" />
            </div>
          </div>
        </div>
        <div className="text-right text-sm text-gray-500">
          <div className="flex gap-2 items-center">
            Story points:{' '}
            <span className="font-bold">
              <div className="h-2 bg-gray-200 rounded-full dark:bg-gray-700 w-[150px]" />
            </span>
          </div>
          <div className="flex gap-2 items-center">
            Temps nécessaire estimé:{' '}
            <div className="h-2 bg-gray-200 rounded-full dark:bg-gray-700 w-[150px]" />
          </div>
        </div>
      </div>
      <div className="flex w-full justify-between items-center rounded-lg bg-gray-100 px-4 py-2 text-left text-sm font-medium text-gray-900 hover:bg-gray-200 focus:outline-none focus-visible:ring focus-visible:ring-gray-500 focus-visible:ring-opacity-75">
        <h3 className="text-lg leading-6 font-medium text-gray-700">Équipe</h3>

        <div className="flex items-center gap-5">
          <div className="flex gap-2 items-center">
            temps disponible de l&apos;équipe:{' '}
            <div className="h-2 bg-gray-200 rounded-full dark:bg-gray-700 w-[50px]" />
          </div>
          <ChevronUpIcon className="h-5 w-5" />
        </div>
      </div>
    </div>
  );
}
