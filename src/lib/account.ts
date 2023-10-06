import { Account } from '.prisma/client';
import { Session } from 'next-auth';
import { z } from 'zod';
import prisma from '../../prisma/db';
import { validateData } from '@/lib/jira.service';

export async function getAccessToken(session: Session | null) {
  if (session) {
    const account = await getValidAccount(session.user.id);
    if (account) {
      return account.access_token;
    }
  }
}

export async function getAccount(userId: string) {
  return prisma.account.findFirst({
    where: {
      userId,
    },
  });
}

function isTokenExpired(expires_at: number) {
  const tokenCurrentExpiration = new Date(expires_at);
  // tokenCurrentExpiration.setMinutes(tokenCurrentExpiration.getMinutes() - 59);
  const tokenNewExpirationTimeInMilliseconds = tokenCurrentExpiration.getTime();
  // console.log(
  //   `token is still valid for:${
  //     (tokenNewExpirationTimeInMilliseconds - Date.now()) / (60 * 1000)
  //   } minutes`
  // );
  return Date.now() >= tokenNewExpirationTimeInMilliseconds;
}

async function refreshedToken(account: Account) {
  if (account.refresh_token) {
    const token = await getRefreshedToken(account.refresh_token);
    return prisma.account.update({
      where: {
        id: account.id,
      },
      data: {
        refresh_token: token.refresh_token,
        access_token: token.access_token,
        expires_at: Date.now() + token.expires_in * 1000,
      },
    });
  }
}

function validateToken(data: unknown) {
  console.log('trying to validate token');
  const RefreshTokenSchema = z.object({
    access_token: z.string(),
    refresh_token: z.string(),
    expires_in: z.number(),
  });

  return RefreshTokenSchema.parse(data);
}

async function getRefreshedToken(refresh_token: string) {
  console.log("token isn't valid anymore refreshing it");
  const ATLASSIAN_REFRESH_TOKEN_URL = 'https://auth.atlassian.com/oauth/token';

  const response = await fetch(ATLASSIAN_REFRESH_TOKEN_URL, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      grant_type: 'refresh_token',
      client_id: process.env.ATLASSIAN_CLIENT_ID,
      client_secret: process.env.ATLASSIAN_CLIENT_SECRET,
      refresh_token,
    }),
  });

  if (!response.ok) {
    const message = await response.text();
    console.log(`Error refreshing access token ${message}`);
    throw new Error(`Error refreshing access token ${message}`);
  }

  return validateToken(await response.json());
}

export async function getValidAccount(userId: string): Promise<Account | undefined> {
  const account = await getAccount(userId);
  if (account?.expires_at) {
    if (isTokenExpired(Number(account.expires_at))) {
      return refreshedToken(account);
    } else {
      return account;
    }
  }
}

export async function getAccessTokenClient(session: Session) {
  try {
    const response = await fetch(`/api/account?userId=${session.user.id}`);
    if (response.ok) {
      const data = await response.json();
      const { accessToken } = validateData(z.object({ accessToken: z.string() }), data);
      return accessToken;
    }
  } catch (error) {}
}
