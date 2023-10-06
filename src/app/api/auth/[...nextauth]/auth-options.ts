import { AuthOptions } from 'next-auth';
import { atlassianProvider } from '@/app/api/auth/[...nextauth]/atlassian-provider';

import { PrismaAdapter } from '@auth/prisma-adapter';
import { prisma } from '../../../../../prisma/client';
import { Adapter } from 'next-auth/adapters';
export default {
  secret: process.env.NEXTAUTH_SECRET,
  providers: [atlassianProvider],
  adapter: PrismaAdapter(prisma) as Adapter,
  callbacks: {
    async session({ session, user }) {
      session.user.id = user.id;
      return session;
    },
  },
} satisfies AuthOptions;
