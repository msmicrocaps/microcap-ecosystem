'use client';
import {useRef,useState,useMemo} from 'react';
import {decemberCompanies} from '../../lib/december-one-on-one-companies.js';
import {filterCompanies} from '../../lib/company-selection-pagination.js';

export default function DecemberOneOnOneForm(){
 const [email,setEmail]=useState(''),[search,setSearch]=useState(''),[selected,setSelected]=useState([]),[trap,setTrap]=useState(''),[busy,setBusy]=useState(false),[done,setDone]=useState(false),[message,setMessage]=useState('');
 const inFlight=useRef(false);
 const visible=useMemo(()=>filterCompanies(decemberCompanies,search.replace(/\$/g,'')),[search]);
 const toggle=t=>setSelected(prev=>prev.includes(t)?prev.filter(x=>x!==t):[...prev,t]);
 async function submit(e){
  e.preventDefault();if(inFlight.current)return;
  if(!selected.length){setMessage('Please select at least one management team.');return;}
  inFlight.current=true;setBusy(true);setMessage('');
  try{
   const src=new URLSearchParams(window.location.search).get('src')||'';
   const r=await fetch('/api/one-on-one-requests',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({email,selected,src,bot_field:trap})});
   const data=await r.json();
   if(!r.ok||data.ok!==true)throw Error(data.message||'Could not save your request. Please try again.');
   setDone(true);
  }catch(err){setMessage(err.message||'Could not save your request. Please try again.');}
  finally{inFlight.current=false;setBusy(false);}
 }
 if(done)return <section role="status" className="event-card selection-success"><h2>Request Received</h2><p>Thanks for your interest. We'll use your selections to help plan the one-on-one sessions and contact you with updates.</p><p>Submitting a request expresses interest. It does not guarantee a meeting, since sessions will depend on management availability and scheduling.</p><a className="btn btn-primary" href="/conferences/post-conference-one-on-ones/">Back to Post-Conference One-on-Ones →</a></section>;
 return <form onSubmit={submit} className="event-card selection-form follow-up-form">
  <label htmlFor="request-email">Email address <span aria-hidden="true">*</span></label>
  <input id="request-email" type="email" autoComplete="email" value={email} onChange={e=>setEmail(e.target.value)} required maxLength={180} placeholder="you@example.com"/>
  <div className="selection-section">
   <div className="selection-heading"><h2>Choose management teams</h2><span className="chip" aria-live="polite">{selected.length} selected</span></div>
   <label htmlFor="request-search">Search by company name or ticker</label>
   <input id="request-search" type="search" value={search} onChange={e=>setSearch(e.target.value)} placeholder="Search companies or tickers…"/>
   {selected.length>0&&<div className="selection-chips" aria-label="Selected companies">{decemberCompanies.filter(c=>selected.includes(c.ticker)).map(c=><button key={c.ticker} type="button" onClick={()=>toggle(c.ticker)} aria-label={'Remove '+c.name}>{c.ticker} ×</button>)}</div>}
   <fieldset className="company-checkbox-list"><legend className="sr-only">December conference companies</legend>
    {visible.map(c=><label key={c.ticker} className={'company-option'+(selected.includes(c.ticker)?' selected':'')}><input type="checkbox" checked={selected.includes(c.ticker)} onChange={()=>toggle(c.ticker)}/><span><strong>{c.name}</strong><small>{[c.ticker,...c.aliases.filter(a=>a==='INXSF')].join(' / ')}</small></span></label>)}
    {!visible.length&&<p className="selection-empty">No matching companies. Try a different name or ticker.</p>}
   </fieldset>
  </div>
  <label className="selection-trap" aria-hidden="true">Leave blank<input tabIndex={-1} autoComplete="off" value={trap} onChange={e=>setTrap(e.target.value)}/></label>
  <p className="inline-note">Requests are open to everyone and do not guarantee a meeting. We'll use your email to organize sessions and contact you about this request, not to subscribe you to marketing. <a href="/privacy/">Privacy Policy</a></p>
  <button type="submit" className="btn btn-primary" disabled={busy}>{busy?'Submitting…':'Submit My Request'}</button>
  {message&&<p className="event-form-status" role="alert">{message}</p>}
 </form>;
}
