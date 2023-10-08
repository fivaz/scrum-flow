import { getBoards } from '@/lib/board.service';
import { getAuthDataServer } from '@/lib/jira.service';
import { redirect } from 'next/navigation';

export default async function InitPage() {
  const { accessToken, cloudId } = await getAuthDataServer();

  const [firstBoard] = await getBoards(accessToken, cloudId);

  redirect(`${firstBoard.id}/sprint`);
}
