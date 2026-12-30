'use client';
import {useEffect} from 'react';
import {januaryPath,campaignQuery,campaignSource} from '../../lib/january-campaign.js';
export default function JanuaryCampaignEffects({pathname}){
 useEffect(()=>{
  const source=campaignSource(Object.fromEntries(new URLSearchParams(location.search)));
  const query=campaignQuery(source);
  if(pathname==='/conferences/december-2026/'&&location.hash==='#request-one-on-one'){location.replace(januaryPath+query+'#request-companies');return;}
  const send=event=>fetch('/api/january-campaign-event/',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({event,...source}),keepalive:true}).catch(()=>{});
  if(pathname===januaryPath)send('visit');
  // Preserve campaign attribution in links to the canonical page. Never forward arbitrary IDs or email.
  for(const a of document.querySelectorAll('a[href]')){
   const url=new URL(a.getAttribute('href'),location.href);
   if(url.origin===location.origin&&url.pathname===januaryPath&&query&&!url.search){a.setAttribute('href',januaryPath+query+url.hash);}
  }
  const click=e=>{const a=e.target.closest?.('a[href]');if(!a)return;const u=new URL(a.href,location.href);if(u.origin===location.origin&&u.pathname===januaryPath&&u.hash==='#request-companies')send('choose_companies');};
  document.addEventListener('click',click);return()=>document.removeEventListener('click',click);
 },[pathname]);
 return null;
}
