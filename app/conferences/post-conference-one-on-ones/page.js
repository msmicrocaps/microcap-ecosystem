import { permanentRedirect } from 'next/navigation';

// Preserve previously shared campaign URLs without duplicating the details page.
export default function LegacyFollowUpPage(){
  permanentRedirect('/conferences/december-2026/');
}
