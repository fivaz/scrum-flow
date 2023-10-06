import { NextResponse } from 'next/server';
import { getValidAccount } from '@/lib/account';
export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const userId = searchParams.get('userId');
  if (userId) {
    const account = await getValidAccount(userId);
    if (account) {
      return NextResponse.json({ accessToken: account.access_token });
    }
  }
  return new Response("userId or account doesn't exist", { status: 500 });
}
