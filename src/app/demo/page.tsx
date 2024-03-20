import { redirect } from 'next/navigation';

export default async function InitPage() {
  redirect('/?demo=true');
}
