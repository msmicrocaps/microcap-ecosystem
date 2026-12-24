'use client';
import { useState,useEffect } from 'react';
import { sourceTags } from '../data/events.js';
export default function EventInterestForm({eventId}) {
  const florida=eventId==='february-2027';
  const [source,setSource]=useState('');
  const [status,setStatus]=useState('');const [busy,setBusy]=useState(false);const [done,setDone]=useState(false);
  useEffect(()=>{const src=new URLSearchParams(window.location.search).get('src');if(sourceTags.includes(src))setSource(src);},[]);
  async function submit(e){e.preventDefault();if(busy)return;setBusy(true);setStatus('');
    const body=Object.fromEntries(new FormData(e.currentTarget));
    try{const res=await fetch('/api/event-interest',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(body)});const data=await res.json();if(!res.ok||!data.ok)throw new Error(data.message||'Unable to save your interest. Please try again.');setDone(true);}
    catch(err){setStatus(err.message||'Unable to save your interest. Please try again.');}finally{setBusy(false);}
  }
  if(done)return <div className="event-form-status" role="status"><h2>{florida?"You're on the interest list.":"You're on the updates list."}</h2><p>{florida?"We'll email you the venue, participating companies and schedule as they are confirmed.":"We'll email you when the event details and registration information are confirmed."}</p><a href="/conferences/#upcoming">Explore upcoming conferences →</a></div>;
  return <form className="event-interest-form" onSubmit={submit}>
    <input type="hidden" name="event_id" value={eventId}/><input type="hidden" name="src" value={source}/>
    <div className="interest-fields"><label>First name<input name="first_name" autoComplete="given-name" required maxLength={100}/></label><label>Last name<input name="last_name" autoComplete="family-name" required maxLength={100}/></label></div>
    <label>Email<input type="email" name="email" autoComplete="email" required maxLength={180}/></label>
    {florida&&<><label>Phone (optional)<input type="tel" name="phone" autoComplete="tel" maxLength={50}/></label>
      <label>Likelihood of attending<select name="likelihood" required defaultValue=""><option value="" disabled>Select one</option>{['I plan to come','Probably','Interested, not sure yet'].map(v=><option key={v}>{v}</option>)}</select></label></>}
    <label>I am a<select name="role" required defaultValue=""><option value="" disabled>Select one</option>{['Investor','Company interested in presenting','Other'].map(v=><option key={v}>{v}</option>)}</select></label>
    <label className="interest-trap" aria-hidden="true">Leave blank<input name="bot_field" tabIndex={-1} autoComplete="off"/></label>
    <p className="inline-note">By submitting, you request updates about this event only. See our <a href="/privacy/">Privacy Policy</a>.</p>
    <button className="btn btn-primary" type="submit" disabled={busy}>{busy?'Submitting…':florida?"I’m interested":"Get updates"}</button>
    {status&&<p role="alert" className="event-form-status">{status}</p>}
  </form>;
}
