import { auth } from '@/auth';

export async function GET() {
  const session = await auth();

  if (!session?.access_token) {
    return new Response('Unauthorized', { status: 401 });
  }

  return new Response(JSON.stringify({ access_token: session.access_token }), {
    status: 200,
    headers: { 'Content-Type': 'application/json' },
  });
}
