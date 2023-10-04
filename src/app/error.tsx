'use client'; // Error components must be Client Components
import { useEffect } from 'react';
import { UnauthorizedError } from '@/lib/UnauthorizedError';
import Reload from '@/components/error/reload';
import UnexpectedError from '@/components/error/unexpected-error';

interface ErrorPageProps {
  error: Error;
}
export default function ErrorPage({ error }: ErrorPageProps) {
  console.log('error');
  useEffect(() => {
    // Log the error to an error reporting service
    console.error(error);
  }, [error]);

  if (error instanceof UnauthorizedError) {
    console.log('error is instance of Unauthorized');
    return <Reload />;
  }
  console.log('error is not instance of Unauthorized');
  return <UnexpectedError />;
}
