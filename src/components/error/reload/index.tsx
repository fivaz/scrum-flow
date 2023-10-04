'use client';
import { usePathname, useSearchParams } from 'next/navigation';
import Loading from '@/components/loading';
import { useEffect } from 'react';
import UnexpectedError from '@/components/error/unexpected-error';

interface ReloadProps {
  attempt?: number;
}

export default function Reload({ attempt = 1 }: ReloadProps) {
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const canRetry = attempt < 3;

  useEffect(() => {
    if (canRetry) {
      console.log('attempt', attempt);
      console.log(`Reload Component: trying ${attempt} attempt`);
      const params = new URLSearchParams(Array.from(searchParams.entries()));
      params.set('attempt', `${attempt + 1}`);
      window.location.href = `${pathname}?${params.toString()}`;
    } else {
      console.log('Reload Component: 3 attempts reached');
    }
  }, [attempt, canRetry, pathname, searchParams]);

  return canRetry ? <Loading /> : <UnexpectedError />;
}
