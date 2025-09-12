import { Session } from 'next-auth';
import { z } from 'zod';

export function getAccessToken(session: Session | null) {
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
      client_id: process.env.AUTH_ATLASSIAN_ID,
      client_secret: process.env.AUTH_ATLASSIAN_SECRET,
      refresh_token,
    }),
  });

  if (!response.ok) {
    const message = await response.text();
    console.log(`Error refreshing access token ${message}`);
    throw new Error(`Error refreshing access token ${message}`);
  }

  const data = await response.json();
  const token = validateToken(data);
  return { ...token, expires_at: Math.floor(Date.now() / 1000 + 3600) };
}

export async function getAccessTokenClient(): Promise<string> {
  try {
    const response = await fetch(`/api/token`);
    if (!response.ok) {
      throw new Error('Failed to fetch token');
    }

    const data = await response.json();
    const schema = z.object({ access_token: z.string() });
    const parsed = schema.parse(data);

    return parsed.access_token;
  } catch (error) {
    console.error('Error fetching token:', error);
    throw error; // rethrow if you want the caller to handle it
  }
}
