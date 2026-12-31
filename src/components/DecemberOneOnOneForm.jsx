'use client';
import {useRef,useState,useMemo} from 'react';
import {decemberCompanies} from '../../lib/december-one-on-one-companies.js';
import {campaignSource,uniqueSuggestions} from '../../lib/december-campaign.js';
import {filterCompanies} from '../../lib/company-selection-pagination.js';

export default function DecemberOneOnOneForm(){
 const [firstName,setFirstName]=useState(''),[company,setCompany]=useState(''),[suggestions,setSuggestions]=useState([]);
 const [email,setEmail]=useState(''),[search,setSearch]=useState(''),[selected,setSelected]=useState([]),[trap,setTrap]=useState(''),[busy,setBusy]=useState(false),[done,setDone]=useState(false),[message,setMessage]=useState('');
 const inFlight=useRef(false),lastRequest=useRef(null);
 const visible=useMemo(()=>filterCompanies(decemberCompanies,search.replace(/\$/g,'')),[search]);
 const toggle=t=>setSelected(prev=>prev.includes(t)?prev.filter(x=>x!==t):[...prev,t]);
 const addCompany=()=>{
  if(!company.trim())return;
  const next=uniqueSuggestions([...suggestions,company]);
  if(next.length>30){setMessage('Please add no more than 30 companies.');return;}
  setSuggestions(next);setCompany('');setMessage('');
 };
 async function submit(e){
  e.preventDefault();if(inFlight.current)return;
  const list=uniqueSuggestions([...suggestions,company]);
  if(!firstName.trim()){setMessage('Please enter your first name.');return;}
  if(!selected.length&&!list.length){setMessage('Please choose a management team or suggest another company.');return;}
  if(list.length>30){setMessage('Please add no more than 30 companies.');return;}
  inFlight.current=true;setBusy(true);setMessage('');
  try{
   const payload={first_name:firstName.trim(),email:email.trim(),selected,suggestions:list,...campaignSource(Object.fromEntries(new URLSearchParams(location.search))),bot_field:trap};
   const signature=JSON.stringify(payload);if(lastRequest.current?.signature!==signature)lastRequest.current={signature,key:new Date().toISOString().slice(0,10)+'/'+crypto.randomUUID()};
   const r=await fetch('/api/conference-meeting-requests/',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({...payload,request_id:lastRequest.current.key})});
   const data=await r.json();
   if(!r.ok||data.ok!==true)throw Error(data.message||'Could not save your request. Please try again.');
   setDone(true);
  }catch(err){setMessage(err.message||'Could not save your request. Please try again.');}
  finally{inFlight.current=false;setBusy(false);}
 }
 if(done)return <section role="status" className="event-card selection-success"><h2>Thank you!</h2><p>We’ve received your request. We’ll use your selections and suggestions to plan investor conversations and contact you as opportunities are confirmed.</p></section>;
 return <form onSubmit={submit} className="event-card selection-form follow-up-form">
  <div className="meeting-contact-fields">
   <label htmlFor="request-first-name">First name <span aria-hidden="true">*</span><input id="request-first-name" autoComplete="given-name" value={firstName} onChange={e=>setFirstName(e.target.value)} required maxLength={100} placeholder="First name"/></label>
   <label htmlFor="request-email">Email address <span aria-hidden="true">*</span><input id="request-email" type="email" autoComplete="email" value={email} onChange={e=>setEmail(e.target.value)} required maxLength={180} placeholder="you@example.com"/></label>
  </div>
  <div className="selection-section">
   <div className="selection-heading"><h2>Choose management teams</h2><span className="chip" aria-live="polite">{selected.length} selected</span></div>
   <p className="meeting-field-hint">Select any of the December conference companies you’d like to meet.</p>
   <label htmlFor="request-search" className="sr-only">Search by company name or ticker</label>
   <input id="request-search" type="search" value={search} onChange={e=>setSearch(e.target.value)} placeholder="Search companies or tickers…"/>
   {selected.length>0&&<div className="selection-chips" aria-label="Selected companies">{decemberCompanies.filter(c=>selected.includes(c.ticker)).map(c=><button key={c.ticker} type="button" onClick={()=>toggle(c.ticker)} aria-label={'Remove '+c.name}>{c.ticker} ×</button>)}</div>}
   <fieldset className="company-checkbox-list"><legend className="sr-only">December conference companies</legend>
    {visible.map(c=><label key={c.ticker} className={'company-option'+(selected.includes(c.ticker)?' selected':'')}><input type="checkbox" checked={selected.includes(c.ticker)} onChange={()=>toggle(c.ticker)}/><span><strong>{c.name}</strong><small>{(c.ticker==='CANOF'?['CNO.V','CANOF']:[c.ticker,...c.aliases]).join(' / ')}</small></span></label>)}
    {!visible.length&&<p className="selection-empty">No matching companies. Try a different name or ticker.</p>}
   </fieldset>
  </div>
  <div className="selection-section meeting-suggestions">
   <div className="meeting-suggestions-heading"><h2>Interested in other companies?</h2><span className="meeting-optional">Optional</span></div>
   <p className="meeting-field-hint">Suggest companies you’d like to meet, even if you haven't selected any above.</p>
   <label htmlFor="meeting-other-company" className="sr-only">Company name or ticker</label>
   <div className="suggestion-input"><input id="meeting-other-company" value={company} onChange={e=>setCompany(e.target.value)} placeholder="Company name or ticker" maxLength={200} onKeyDown={e=>{if(e.key==='Enter'){e.preventDefault();addCompany();}}}/><button type="button" className="btn btn-secondary" disabled={!company.trim()||busy} onClick={addCompany}>Add Company</button></div>
   {suggestions.length>0&&<div className="selection-chips" aria-label="Suggested companies">{suggestions.map(c=><button key={c} type="button" onClick={()=>setSuggestions(prev=>prev.filter(x=>x!==c))} aria-label={'Remove suggested '+c}>{c} ×</button>)}</div>}
  </div>
  <p className="form-availability">We’ll do our best to arrange meetings based on your selections and suggestions, depending on management availability.</p>
  <label className="selection-trap" aria-hidden="true">Leave blank<input tabIndex={-1} autoComplete="off" value={trap} onChange={e=>setTrap(e.target.value)}/></label>
  <div className="meeting-submit-row"><p className="inline-note">Requests are open to everyone. We'll use your name and email to follow up on this request, not to subscribe you to marketing. <a href="/privacy/">Privacy Policy</a></p>
  <button type="submit" className="btn btn-primary" disabled={busy}>{busy?'Submitting…':'Submit My Request'}</button></div>
  {message&&<p className="event-form-status" role="alert">{message}</p>}
 </form>;
}
