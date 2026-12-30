'use client';
import {useRef,useState} from 'react';
import {campaignSource,uniqueSuggestions} from '../../lib/december-campaign.js';
export default function OtherCompanySuggestionsForm(){
 const [email,setEmail]=useState(''),[company,setCompany]=useState(''),[suggestions,setSuggestions]=useState([]),[busy,setBusy]=useState(false),[done,setDone]=useState(false),[message,setMessage]=useState(''),[trap,setTrap]=useState('');
 const lock=useRef(false),lastRequest=useRef(null);
 const add=()=>{if(!company.trim())return;if(suggestions.length>=30){setMessage('Please add no more than 30 companies.');return;}setSuggestions(prev=>uniqueSuggestions([...prev,company]).slice(0,30));setCompany('');setMessage('');};
 async function submit(e){
  e.preventDefault();if(lock.current)return;
  const list=uniqueSuggestions([...suggestions,company]);if(!list.length||list.length>30){setMessage('Please enter at least one company name or ticker (maximum 30).');return;}
  lock.current=true;setBusy(true);setMessage('');
  try{const payload={email,suggestions:list,...campaignSource(Object.fromEntries(new URLSearchParams(location.search))),bot_field:trap};
   const signature=JSON.stringify(payload);if(lastRequest.current?.signature!==signature)lastRequest.current={signature,key:new Date().toISOString().slice(0,10)+'/'+crypto.randomUUID()};
   const r=await fetch('/api/other-company-suggestions/',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({...payload,request_id:lastRequest.current.key})});const data=await r.json();if(!r.ok||!data.ok)throw Error(data.message||'Could not save your suggestions. Please try again.');setDone(true);
  }catch(e){setMessage(e.message||'Could not save your suggestions. Please try again.');}finally{lock.current=false;setBusy(false);}
 }
 if(done)return <section className="event-card selection-success" role="status"><h3>Thank you for your suggestions!</h3><p>We’ll consider these companies when organizing future investor conversations.</p></section>;
 return <form className="selection-form event-card" onSubmit={submit}>
  <label htmlFor="suggestion-email">Email address (required)</label><input type="email" id="suggestion-email" required maxLength={180} autoComplete="email" placeholder="you@example.com" value={email} onChange={e=>setEmail(e.target.value)}/>
  <label htmlFor="other-company">Company name or ticker (required)</label><div className="suggestion-input"><input id="other-company" maxLength={200} value={company} onChange={e=>setCompany(e.target.value)} placeholder="Company name or ticker" onKeyDown={e=>{if(e.key==='Enter'){e.preventDefault();add();}}}/><button type="button" className="btn btn-secondary" onClick={add} disabled={!company.trim()}>Add Company</button></div>
  {suggestions.length>0&&<div className="selection-chips">{suggestions.map(s=><button key={s} type="button" onClick={()=>setSuggestions(prev=>prev.filter(v=>v!==s))} aria-label={'Remove '+s}>{s} ×</button>)}</div>}
  <label className="selection-trap" aria-hidden="true">Leave blank<input tabIndex={-1} autoComplete="off" value={trap} onChange={e=>setTrap(e.target.value)}/></label>
  <p className="inline-note">We’ll use your email to follow up on your suggestions, not to subscribe you to marketing. <a href="/privacy/">Privacy Policy</a></p>
  <button className="btn btn-secondary" type="submit" disabled={busy}>{busy?'Submitting…':'Suggest a Company'}</button>{message&&<p className="event-form-status" role="alert">{message}</p>}
 </form>;
}
