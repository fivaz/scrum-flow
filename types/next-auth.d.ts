import NextAuth, { User } from 'next-auth';
import { JWT } from 'next-auth/jwt';

declare module 'next-auth' {
  /**
   * Returned by `useSession`, `getSession` and received as a prop on the `SessionProvider` React Context
   */
  interface Session {
    user: User;
  }

  interface Account {
    access_token: string;
    expires_at: number;
    refresh_token: string;
  }
}
