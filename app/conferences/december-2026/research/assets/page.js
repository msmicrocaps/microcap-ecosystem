import {redirect} from 'next/navigation';
// Preserve old bookmarked attendee links; the December one-pagers are now public.
export default function AssetsPage(){redirect('/conferences/december-2026/research/');}
