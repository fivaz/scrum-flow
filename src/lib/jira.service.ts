import { z } from 'zod';
import { UnauthorizedError } from '@/lib/UnauthorizedError';
import { Session } from 'next-auth';
import { auth } from '@/auth';

import { getAccessToken } from '@/lib/account';
import { redirect } from 'next/navigation';
import { signInPage } from '@/components/layout/dashboard-layout-server/dashboard-layout-client/service';
// This type can be anything except a Promise or a Function
type NotPromiseOrFunction<T extends unknown> = T extends Promise<unknown> | Function ? never : T;

export function validateData<Z, T>(zodSchema: z.ZodType<Z>, data: NotPromiseOrFunction<T>) {
  return zodSchema.parse(data);
}

async function getCloudIdClient(accessToken: string): Promise<string> {
  const url = 'https://api.atlassian.com/oauth/token/accessible-resources';
  // const url = `${process.env.NEXT_PUBLIC_BACKEND_URL as string}/api/resources`;

  const res: Response = await fetch(url, {
    headers: {
      Authorization: 'Bearer ' + accessToken,
      'Content-Type': 'application/json',
    },
  });

  if (!res.ok) {
    console.error('failed fetch resources', await res.text());
    throw new UnauthorizedError(
      "You don't have permission to access this resource, your token is probably invalid"
    );
  }

  const response = await res.json();

  const validatedArray = validateData(
    z.array(
      z.object({
        id: z.string(),
        name: z.string(),
      })
    ),
    response
  );

  if (validatedArray.length === 0) {
    const errorMsg =
      'Your Atlassian token has no accessible resources (Cloud IDs). This often means the required product scopes (e.g., read:jira-work) were not granted during authorization.';
    console.error(errorMsg);
    // You should throw an error here since you can't proceed without a Cloud ID
    throw new Error(errorMsg);
  }

  // Extract the first element after confirming it exists
  const [validatedData] = validatedArray;

  return validatedData.id;
}

export async function getAuthData(session: Session | null) {
  const accessToken = getAccessToken(session);
  if (!accessToken) {
    console.error("Unauthorized access detected, you don't have an access token");
    redirect(`/${signInPage}`);
  }
  const cloudId = await getCloudIdClient(accessToken);
  return { accessToken, cloudId };
}

export async function getAuthDataServer() {
  const session = await auth();
  return getAuthData(session);
}

export async function getApi(
  path: string,
  queryParams: Record<string, string>,
  accessToken: string,
  cloudId: string
) {
  return callApi('GET', path, queryParams, null, accessToken, cloudId);
}

export async function postApi(
  path: string,
  queryParams: Record<string, string>,
  data: unknown,
  accessToken: string,
  cloudId: string
) {
  return callApi('POST', path, queryParams, data, accessToken, cloudId);
}

export async function callApi(
  method: 'GET' | 'POST',
  path: string,
  queryParams: Record<string, string>,
  data: unknown,
  accessToken: string,
  cloudId: string
) {
  const baseUrl = `https://api.atlassian.com/ex/jira/${cloudId}`;

  const url = `${baseUrl}${path}?${new URLSearchParams(queryParams)}`;

  const options: RequestInit = {
    method,
    headers: {
      Accept: 'application/json',
      Authorization: `Bearer ${accessToken}`,
      'Content-Type': 'application/json',
    },
  };

  if (data) {
    options.body = JSON.stringify(data);
  }

  const res = await fetch(url, options);

  if (!res.ok) {
    console.log('res.status', res.status);
    console.log('res.statusText', res.statusText);
    console.error(`failed fetch from ${url}`, await res.text());
    if (res.status === 401) {
      throw new UnauthorizedError(
        "You don't have permission to access this resource, your token is probably invalid"
      );
    }
    throw Error(`Failed to fetch from ${path}`);
  }

  try {
    return await res.json();
  } catch (error) {
    console.log(error);
    return res.status;
  }
}
