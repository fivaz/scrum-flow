import { AuthOptions } from 'next-auth';
import { atlassianProvider } from '@/app/api/auth/[...nextauth]/atlassian-provider';

export default {
  secret: process.env.NEXTAUTH_SECRET,
  providers: [atlassianProvider],
  callbacks: {
    async jwt({ token, account }) {
      try {
        // Persist the OAuth access_token to the token right after sign in
        if (account) {
          token.access_token = account.access_token;
          token.expires_at = account.expires_at;
          token.refresh_token = account.refresh_token;
        }

        return token;
      } catch (error) {
        // The error property will be used client-side to handle the refresh token error
        return { ...token, error: 'RefreshAccessTokenError' };
      }
    },
    async session({ session, token }) {
      // console.log(token.access_token, '\n');
      // Send properties to the client, like an access_token from a provider.
      session.access_token = token.access_token;
      if (token.error) {
        session.error = token.error;
      }
      return session;
    },
  },
} satisfies AuthOptions;
