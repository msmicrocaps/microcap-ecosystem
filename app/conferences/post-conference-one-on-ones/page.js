import {redirect} from 'next/navigation';
import {januaryRedirect} from '@/lib/january-campaign.js';
export default async function LegacyFollowUpPage({searchParams}){redirect(januaryRedirect(await searchParams));}
