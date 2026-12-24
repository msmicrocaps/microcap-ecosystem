import {redirect} from 'next/navigation';

export default async function LegacyRequestPage({searchParams}){
  const params=await searchParams;
  const src=typeof params?.src==='string'?params.src:'';
  redirect('/conferences/december-2026/'+(src?'?src='+encodeURIComponent(src):'')+'#request-one-on-one');
}
