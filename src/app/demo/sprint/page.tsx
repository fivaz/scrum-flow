import { redirect } from 'next/navigation';

export default async function InitPage() {
  redirect('/1/sprint?demo=true');
}
