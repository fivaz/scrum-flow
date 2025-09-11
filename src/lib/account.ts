import { Session } from 'next-auth';
import { z } from 'zod';
import { validateData } from '@/lib/jira.service';

export function getAccessToken(session: Session | null) {
  console.log('session', session);
  if (session) {
    return session.access_token;
  }
}

function validateToken(data: unknown) {
  console.log('trying to validate token');
  const RefreshTokenSchema = z.object({
    access_token: z.string(),
    refresh_token: z.string(),
    expires_in: z.number(),
    error_description: z.string().optional(),
  });

  return RefreshTokenSchema.parse(data);
}

export async function getRefreshedToken(refresh_token: string) {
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
