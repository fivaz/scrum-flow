'use client';
import { usePathname, useSearchParams } from 'next/navigation';
import Loading from '@/components/loading/Loading';
import { useEffect } from 'react';
import UnexpectedError from '@/components/error/unexpected-error/UnexpectedError';

interface ReloadProps {
  attempt?: string | null;
}

export default function Reload({ attempt }: ReloadProps) {
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const attemptNumber = attempt ? Number(attempt) : 1;
  const canRetry = attemptNumber <= 3;

  useEffect(() => {
    if (canRetry) {
      console.log('attempt', attemptNumber);
      console.log(`Reload Component: trying ${attemptNumber} attempt`);
      const params = new URLSearchParams(Array.from(searchParams.entries()));
      params.set('attempt', `${attemptNumber + 1}`);
      window.location.href = `${pathname}?${params.toString()}`;
    } else {
      console.log('Reload Component: 3 attempts reached');
    }
  }, [attemptNumber, canRetry, pathname, searchParams]);

  return canRetry ? <Loading /> : <UnexpectedError />;
}
