'use client';
import {useEffect} from 'react';
import {decemberPath,decemberRedirect} from '../../lib/december-campaign.js';
import {campaignQuery} from '../../lib/january-campaign.js';
export default function DecemberCampaignEffects({pathname}){
 useEffect(()=>{
  const params=Object.fromEntries(new URLSearchParams(location.search));
  if(pathname===decemberPath&&['#january-opportunity','#request-companies'].includes(location.hash)){location.replace(decemberRedirect(params));return;}
  const query=campaignQuery(params);
  if(!query)return;
  for(const a of document.querySelectorAll('a[href]')){
   const url=new URL(a.getAttribute('href'),location.href);
   if(url.origin===location.origin&&url.pathname===decemberPath&&!url.search){a.setAttribute('href',decemberPath+query+url.hash);}
  }
 },[pathname]);
 return null;
}
