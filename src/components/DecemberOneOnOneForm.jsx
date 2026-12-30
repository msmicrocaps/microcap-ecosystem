'use client';
import {useRef,useState,useMemo} from 'react';
import {decemberCompanies} from '../../lib/december-one-on-one-companies.js';
import {campaignSource} from '../../lib/december-campaign.js';
import {filterCompanies} from '../../lib/company-selection-pagination.js';

export default function DecemberOneOnOneForm(){
 const [email,setEmail]=useState(''),[search,setSearch]=useState(''),[selected,setSelected]=useState([]),[trap,setTrap]=useState(''),[busy,setBusy]=useState(false),[done,setDone]=useState(false),[message,setMessage]=useState('');
 const inFlight=useRef(false),lastRequest=useRef(null);
 const visible=useMemo(()=>filterCompanies(decemberCompanies,search.replace(/\$/g,'')),[search]);
 const toggle=t=>setSelected(prev=>prev.includes(t)?prev.filter(x=>x!==t):[...prev,t]);
 async function submit(e){
  e.preventDefault();if(inFlight.current)return;
  if(!selected.length){setMessage('Please select at least one management team.');return;}
  inFlight.current=true;setBusy(true);setMessage('');
  try{
   const payload={email,selected,...campaignSource(Object.fromEntries(new URLSearchParams(location.search))),bot_field:trap};
   const signature=JSON.stringify(payload);if(lastRequest.current?.signature!==signature)lastRequest.current={signature,key:new Date().toISOString().slice(0,10)+'/'+crypto.randomUUID()};
   const r=await fetch('/api/one-on-one-requests/',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({...payload,request_id:lastRequest.current.key})});
   const data=await r.json();
   if(!r.ok||data.ok!==true)throw Error(data.message||'Could not save your request. Please try again.');
   setDone(true);
  }catch(err){setMessage(err.message||'Could not save your request. Please try again.');}
  finally{inFlight.current=false;setBusy(false);}
 }
 if(done)return <section role="status" className="event-card selection-success"><h2>Thank you!</h2><p>We’ve received your request. We’ll do our best to coordinate a conversation with the management teams you selected and contact you as opportunities are confirmed.</p></section>;
 return <form onSubmit={submit} className="event-card selection-form follow-up-form">
  <label htmlFor="request-email">Email address <span aria-hidden="true">*</span></label>
  <input id="request-email" type="email" autoComplete="email" value={email} onChange={e=>setEmail(e.target.value)} required maxLength={180} placeholder="you@example.com"/>
  <div className="selection-section">
   <div className="selection-heading"><h2>Choose management teams</h2><span className="chip" aria-live="polite">{selected.length} selected</span></div>
   <label htmlFor="request-search">Search by company name or ticker</label>
   <input id="request-search" type="search" value={search} onChange={e=>setSearch(e.target.value)} placeholder="Search companies or tickers…"/>
   {selected.length>0&&<div className="selection-chips" aria-label="Selected companies">{decemberCompanies.filter(c=>selected.includes(c.ticker)).map(c=><button key={c.ticker} type="button" onClick={()=>toggle(c.ticker)} aria-label={'Remove '+c.name}>{c.ticker} ×</button>)}</div>}
   <fieldset className="company-checkbox-list"><legend className="sr-only">December conference companies</legend>
    {visible.map(c=><label key={c.ticker} className={'company-option'+(selected.includes(c.ticker)?' selected':'')}><input type="checkbox" checked={selected.includes(c.ticker)} onChange={()=>toggle(c.ticker)}/><span><strong>{c.name}</strong><small>{(c.ticker==='CANOF'?['CNO.V','CANOF']:[c.ticker,...c.aliases]).join(' / ')}</small></span></label>)}
    {!visible.length&&<p className="selection-empty">No matching companies. Try a different name or ticker.</p>}
   </fieldset>
  </div>
  <p className="form-availability">We’ll do our best to arrange meetings with the companies you select, depending on management availability. We’ll keep you updated as opportunities are confirmed.</p>
  <label className="selection-trap" aria-hidden="true">Leave blank<input tabIndex={-1} autoComplete="off" value={trap} onChange={e=>setTrap(e.target.value)}/></label>
  <p className="inline-note">Requests are open to everyone. We'll use your email to coordinate conversations and contact you about this request, not to subscribe you to marketing. <a href="/privacy/">Privacy Policy</a></p>
  <button type="submit" className="btn btn-primary" disabled={busy}>{busy?'Submitting…':'Submit My Request'}</button>
  {message&&<p className="event-form-status" role="alert">{message}</p>}
 </form>;
}
