import {redirect} from 'next/navigation';
import {decemberRedirect} from '@/lib/december-campaign.js';
export default async function LegacyRequestPage({searchParams}){redirect(decemberRedirect(await searchParams));}
