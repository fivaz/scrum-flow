import NextAuth from 'next-auth';
import GitHub from 'next-auth/providers/github';
import Atlassian from 'next-auth/providers/atlassian';
import { jira_scopes } from '@/lib/auth/scopes';
import 'next-auth/jwt';
import { getRefreshedToken } from '@/lib/account';

export const { handlers, signIn, signOut, auth } = NextAuth({
  providers: [GitHub, Atlassian({ authorization: { params: { scope: jira_scopes } } })],
  callbacks: {
    async jwt({ token, account }) {
      // Initial sign-in: Persist access_token, refresh_token, and compute expiry
      if (account) {
        return {
          ...token,
          access_token: account.access_token,
          expires_at: Math.floor(Date.now() / 1000 + (account.expires_in ?? 3600)), // Default to 1 hour if missing
          refresh_token: account.refresh_token,
        };
      }

      // Token still valid: Return as-is
      if (Date.now() < (token.expires_at || 0) * 1000) {
        return token;
      }

      // Token expired: Refresh it
      if (!token.refresh_token) {
        throw new Error('No refresh token available');
      }

      try {
        return {
          ...token,
          ...(await getRefreshedToken(token.refresh_token)),
        };
      } catch (error) {
        console.error('Token refresh error:', error);
        // Optionally, sign out the user or set an error flag
        return {
          ...token,
          error: 'RefreshAccessTokenError',
        };
      }
    },
    async session({ session, token }) {
      if (token.error) {
        session.error = token.error; // Handle in your app (e.g., redirect to sign-in)
      }
      session.access_token = token.access_token as string;
      return session;
    },
  },
});

declare module 'next-auth' {
  interface Session {
    access_token?: string;
    error?: 'RefreshAccessTokenError';
  }
}

declare module 'next-auth/jwt' {
  interface JWT {
    access_token?: string;
    refresh_token?: string;
    expires_at?: number;
    error?: 'RefreshAccessTokenError';
  }
}
