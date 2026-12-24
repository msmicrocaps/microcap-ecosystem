import { pageMetadata } from '@/lib/metadata.js';
import { getJanuaryRoster } from '@/lib/january-company-roster.js';
import OneOnOneRequestTabs from '@/components/OneOnOneRequestTabs.jsx';

export const dynamic = 'force-dynamic';
export const metadata = pageMetadata({title:'Request a One-on-One',description:'Choose management teams from our December conference or help plan the January one-on-one event.',pathname:'/conferences/post-conference-one-on-ones/request/'});
export default function RequestPage(){
  return <OneOnOneRequestTabs roster={getJanuaryRoster()} initialTab="december"/>;
}
