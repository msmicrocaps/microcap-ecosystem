import { redirect } from 'next/navigation';

// The current event is the permanent conference overview.
export default function HomePage() {
  redirect('/conferences/');
}
