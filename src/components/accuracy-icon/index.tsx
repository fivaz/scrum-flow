'use client';
import {
  ArrowDownCircleIcon,
  ArrowUpCircleIcon,
  CheckCircleIcon,
} from '@heroicons/react/24/outline';
import { Tooltip } from 'react-tooltip';

interface AccuracyIconProps {
  estimated: number;
  actual: number;
  id: string | number;
}

export default function AccuracyIcon({ estimated, actual, id }: AccuracyIconProps) {
  if (estimated > actual) {
    return (
      <>
        <ArrowDownCircleIcon
          className="h-5 w-5 text-red-500"
          data-tooltip-id={`${id}`}
          data-tooltip-content="Vous avez sous-estimé"
        />
        <Tooltip id={`${id}`} />
      </>
    );
  }
  if (actual > estimated) {
    return (
      <>
        <ArrowUpCircleIcon
          className="h-5 w-5 text-yellow-500"
          data-tooltip-id={`${id}`}
          data-tooltip-content="Vous avez surestimé"
        />
        <Tooltip id={`${id}`} />
      </>
    );
  }
  return (
    <>
      <CheckCircleIcon
        className="h-5 w-5 text-green-500"
        data-tooltip-id={`${id}`}
        data-tooltip-content="Vous avez estimé correctement"
      />
      <Tooltip id={`${id}`} />
    </>
  );
}
