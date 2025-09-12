'use client'; // Error components must be Client Components
import { useEffect } from 'react';
import UnexpectedError from '@/components/error/unexpected-error/UnexpectedError';

interface ErrorPageProps {
  error: Error;
}
export default function ErrorPage({ error }: ErrorPageProps) {
  useEffect(() => {
    // Log the error to an error reporting service
    console.error(error);
  }, [error]);

  return <UnexpectedError />;
}
