import { NextRequest, NextResponse } from 'next/server';
import { encode, getToken, JWT } from 'next-auth/jwt';
import { z } from 'zod';

function validateToken(data: unknown) {
  console.log('trying to validate token');
  const RefreshTokenSchema = z.object({
    access_token: z.string(),
    refresh_token: z.string(),
    expires_in: z.number(),
  });

  return RefreshTokenSchema.parse(data);
}

const ATLASSIAN_REFRESH_TOKEN_URL = 'https://auth.atlassian.com/oauth/token';
async function refreshAccessToken(token: JWT): Promise<JWT> {
  console.log("token isn't valid anymore refreshing it");

  const response = await fetch(ATLASSIAN_REFRESH_TOKEN_URL, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      grant_type: 'refresh_token',
      client_id: process.env.ATLASSIAN_CLIENT_ID,
      client_secret: process.env.ATLASSIAN_CLIENT_SECRET,
      refresh_token: token.refresh_token,
    }),
  });

  if (!response.ok) {
    const message = await response.text();
    console.log(`Error refreshing access token ${message}`);
    throw new Error(`Error refreshing access token ${message}`);
  }

  const { access_token, expires_in, refresh_token } = validateToken(await response.json());

  return {
    ...token, // Keep the previous token properties
    access_token,
    refresh_token,
    expires_at: Math.floor(Date.now() / 1000 + expires_in),
  };
}

export const config = {
  matcher: ['/sprint', '/report', '/schedules', '/prediction', '/previous-issues'],
};

function signOut(request: NextRequest) {
  const response = NextResponse.redirect(new URL('/api/auth/signin', request.url));

  request.cookies.getAll().forEach((cookie) => {
    if (cookie.name.includes('next-auth.session-token')) {
      response.cookies.delete(cookie.name);
    }
  });

  return response;
}

function shouldUpdateToken(expires_at: number): boolean {
  // const tokenCurrentExpiration = new Date(token.expires_at * 1000);
  // tokenCurrentExpiration.setMinutes(tokenCurrentExpiration.getMinutes() - 59);
  // const tokenNewExpirationTimeStamps = tokenCurrentExpiration.getTime();
  // console.log(`token is still valid for:${(expires_at * 1000 - Date.now()) / (60 * 1000)} minutes`);
  // Calculate the current time in milliseconds
  const currentTime = Date.now();

  // Calculate the expiration time 5 minutes before the token expires
  const margin = 5 * 60 * 1000;

  const expirationTime = expires_at * 1000;

  // Return true if the current time is greater than or equal to the calculated expiration time
  return currentTime >= expirationTime - margin;
}

function addTokenToCookie(newSessionToken: string) {
  const size = 3933; // maximum size of each chunk
  const regex = new RegExp('.{1,' + size + '}', 'g');

  // split the token into an array of strings
  const tokenChunks = newSessionToken.match(regex);

  const sessionCookie = process.env.NEXTAUTH_URL?.startsWith('https://')
    ? '__Secure-next-auth.session-token'
    : 'next-auth.session-token';

  const response = NextResponse.next();

  if (tokenChunks) {
    tokenChunks.forEach((tokenChunk, index) => {
      response.cookies.set(`${sessionCookie}.${index}`, tokenChunk);
    });
  }

  console.log('token refreshed');
  return response;
}

export async function middleware(request: NextRequest) {
  const token = await getToken({ req: request });

  if (!token?.expires_at) {
    return signOut(request);
  }

  if (shouldUpdateToken(token.expires_at)) {
    try {
      console.log('shouldUpdateToken');
      const newToken = await refreshAccessToken(token);

      const newSessionToken = await encode({
        secret: process.env.NEXTAUTH_SECRET as string,
        token: {
          ...token,
          ...newToken,
        },
        maxAge: 30 * 24 * 60 * 60,
      });

      return addTokenToCookie(newSessionToken);
    } catch (error) {
      return signOut(request);
    }
  }

  return NextResponse.next();
}
