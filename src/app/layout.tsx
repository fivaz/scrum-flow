import './globals.css';

import { ReactNode, Suspense } from 'react';
import NextAuthProvider from '@/app/api/auth/[...nextauth]/context';
import Loading from '@/components/loading/Loading';
import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Scrum Flow',
};

export default async function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className="h-full bg-gray-50">
      <body className="h-full">
        <Suspense fallback={<Loading />}>
          <NextAuthProvider>{children}</NextAuthProvider>
        </Suspense>
      </body>
    </html>
  );
}
