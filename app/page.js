import { redirect } from 'next/navigation';

// The current event is the temporary landing destination for this conference cycle.
export default function HomePage() {
  redirect('/conferences/december-2026/');
}
