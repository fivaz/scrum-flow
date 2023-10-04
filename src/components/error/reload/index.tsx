'use client';
import { usePathname, useRouter, useSearchParams } from 'next/navigation';
import Loading from '@/components/loading';
import { useEffect } from 'react';
import UnexpectedError from '@/components/error/unexpected-error';

interface ReloadProps {
  attempt?: number;
}

export default function Reload({ attempt = 1 }: ReloadProps) {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const canRetry = attempt < 3;

  function refreshWithRetry() {
    const params = new URLSearchParams(Array.from(searchParams.entries()));
    params.set('attempt', `${attempt + 1}`);
    router.push(`${pathname}?${params.toString()}`);
  }

  useEffect(() => {
    if (canRetry) {
      console.log(`Reload Component: trying ${attempt} attempt`);
      refreshWithRetry();
    } else {
      console.log('Reload Component: 3 attempts reached');
    }
  }, []);

  return canRetry ? <Loading /> : <UnexpectedError />;
}
