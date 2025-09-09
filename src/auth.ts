import NextAuth from 'next-auth';
import GitHub from 'next-auth/providers/github';
import Atlassian from 'next-auth/providers/atlassian';
import { jira_scopes } from '@/lib/auth/scopes';

export const { handlers, signIn, signOut, auth } = NextAuth({
  providers: [GitHub, Atlassian({ authorization: { params: { scope: jira_scopes } } })],
  callbacks: {
    async jwt({ token, account }) {
      if (account) {
        token.accessToken = account.access_token;
      }
      return token;
    },
    async session({ session, token }) {
      session.accessToken = token.accessToken as string;
      return session;
    },
  },
});

declare module 'next-auth' {
  interface Session {
    accessToken?: string;
  }
}
