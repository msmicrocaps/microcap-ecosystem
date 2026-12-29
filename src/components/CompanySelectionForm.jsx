'use client';
import {useMemo,useState,useRef} from 'react';
import {filterCompanies,paginateCompanies} from '../../lib/company-selection-pagination.js';
import {featuredCompanies,normalizeSuggestions,campaignSource,companyMatch} from '../../lib/january-campaign.js';

export default function CompanySelectionForm({companies,complete}){
 const [search,setSearch]=useState(''),[email,setEmail]=useState(''),[fullName,setFullName]=useState(''),[investorType,setInvestorType]=useState(''),[questions,setQuestions]=useState(''),[selected,setSelected]=useState([]),[suggestion,setSuggestion]=useState(''),[suggestions,setSuggestions]=useState([]),[busy,setBusy]=useState(false),[done,setDone]=useState(false),[message,setMessage]=useState(''),[choiceError,setChoiceError]=useState(''),[trap,setTrap]=useState(''),[page,setPage]=useState(1);
 const lock=useRef(false),lastRequest=useRef(null);
 const featured=useMemo(()=>featuredCompanies(companies),[companies]);
 const others=useMemo(()=>companies.filter(c=>!featured.some(f=>f.ticker===c.ticker)),[companies,featured]);
 const matching=useMemo(()=>filterCompanies(others,search),[others,search]);
 const {items:visible,currentPage,pageCount,start,end}=paginateCompanies(matching,page);
 function searchCompanies(value){setSearch(value);setPage(1);}
 const toggle=t=>{setChoiceError('');setSelected(prev=>prev.includes(t)?prev.filter(x=>x!==t):[...prev,t]);};
 function addSuggestion(){const value=suggestion.trim();if(!value)return;const match=companyMatch(value,companies);if(!match&&suggestions.length>=30){setChoiceError('Please add no more than 30 custom companies.');return;}if(match)setSelected(prev=>[...new Set([...prev,match.ticker])]);else setSuggestions(prev=>normalizeSuggestions([],[...prev,value],companies).suggestions.slice(0,30));setSuggestion('');setChoiceError('');}
 async function submit(e){
  e.preventDefault();if(lock.current)return;
  const normalized=normalizeSuggestions(selected,[...suggestions,suggestion],companies);
  if(!normalized.tickers.length&&!normalized.suggestions.length){setChoiceError('Select at least one company or suggest another company.');document.getElementById('company-choice-error')?.scrollIntoView({block:'center'});return;}
  if(normalized.suggestions.length>30){setChoiceError('Please add no more than 30 custom companies.');return;}
  lock.current=true;setBusy(true);setMessage('');setChoiceError('');
  const payload={email,full_name:fullName,investor_type:investorType,questions,selected:normalized.tickers,suggestions:normalized.suggestions,...campaignSource(Object.fromEntries(new URLSearchParams(location.search))),bot_field:trap};
  const signature=JSON.stringify(payload);
  if(lastRequest.current?.signature!==signature)lastRequest.current={signature,key:new Date().toISOString().slice(0,10)+'/'+crypto.randomUUID()};
  try{
   const r=await fetch('/api/company-selections/',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({...payload,request_id:lastRequest.current.key})});
   const data=await r.json();if(!r.ok||!data.ok)throw Error(data.message||'Could not save your requests. Please try again.');
   setDone(true);
  }catch(err){setMessage(err.message||'Could not save your requests. Please try again.');}finally{lock.current=false;setBusy(false);}
 }
 if(done)return <section id="request-companies" role="status" className="event-card selection-success"><h2>Thanks! We've received your requests.</h2><p>We'll use your selections to help plan the January event and contact you as meeting opportunities are confirmed.</p><a className="btn btn-primary" href="/conferences/december-2026/">Explore the December Conference →</a></section>;
 const option=c=><label key={c.ticker} className={'company-option'+(selected.includes(c.ticker)?' selected':'')}><input type="checkbox" checked={selected.includes(c.ticker)} onChange={()=>toggle(c.ticker)}/><span><strong>{c.name}</strong><small>{[c.ticker,...c.aliases].join(' · ')}</small></span></label>;
 return <form id="request-companies" className="event-card selection-form" onSubmit={submit}>
   <h2>Who Would You Like to Meet?</h2><p>Select the companies you'd like to speak with, or suggest others you'd like us to invite.</p>
   <p className="form-availability">We'll do our best to arrange meetings with the companies you select or suggest, depending on management availability. We'll keep you updated as sessions are confirmed.</p>
   <label htmlFor="selection-email">Email address <span aria-hidden="true">*</span></label><input id="selection-email" type="email" required maxLength={180} autoComplete="email" value={email} onChange={e=>setEmail(e.target.value)} placeholder="you@example.com"/>
   <div className="optional-fields"><label>Full name (optional)<input autoComplete="name" maxLength={150} value={fullName} onChange={e=>setFullName(e.target.value)}/></label><label>Which best describes you? (optional)<select value={investorType} onChange={e=>setInvestorType(e.target.value)}><option value="">Select investor type</option><option>Individual investor</option><option>Professional investor / fund manager</option><option>Other</option></select></label></div>
   <div className="selection-section">
    <div className="selection-heading"><h2>December Conference Companies</h2><span className="chip" aria-live="polite">{selected.length} selected</span></div>
    <fieldset className="company-checkbox-list featured-companies"><legend className="sr-only">Featured December companies</legend>{featured.map(option)}</fieldset>
    {selected.length>0&&<div className="selection-chips" aria-label="Selected companies">{companies.filter(c=>selected.includes(c.ticker)).map(c=><button type="button" key={c.ticker} onClick={()=>toggle(c.ticker)} aria-label={'Remove '+c.name}>{c.ticker} ×</button>)}</div>}
    <h2>Search Other Companies</h2>
    {!complete&&<p className="inline-note">More companies are being added. You can suggest any company below.</p>}
    <label htmlFor="company-search">Search by company name or ticker</label><input id="company-search" type="search" value={search} onChange={e=>searchCompanies(e.target.value)} placeholder="Search companies or tickers…"/>
    <fieldset className="company-checkbox-list"><legend className="sr-only">Other companies available for selection</legend>{visible.map(option)}{!visible.length&&<p className="selection-empty">No matches. Suggest a company below.</p>}</fieldset>
    <div className="company-pagination" role="group" aria-label="Company list pagination">
     <p className="inline-note" aria-live="polite">{matching.length?`Showing ${start}–${end} of ${matching.length} other companies`:'0 companies found'}</p>
     {pageCount>1&&<div className="company-pagination-controls">
      <button type="button" className="btn btn-secondary" disabled={currentPage===1} onClick={()=>setPage(currentPage-1)}>Previous</button>
      <label className="company-page-label">Page <select aria-label="Company list page" value={currentPage} onChange={e=>setPage(Number(e.target.value))}>{Array.from({length:pageCount},(_,i)=><option key={i+1} value={i+1}>{i+1}</option>)}</select> of {pageCount}</label>
      <button type="button" className="btn btn-secondary" disabled={currentPage===pageCount} onClick={()=>setPage(currentPage+1)}>Next</button>
     </div>}
    </div>
   </div>
   <div className="selection-section"><h2>Suggest Other Companies</h2><p>Is there another company whose management you'd like to speak with? Enter its name or ticker below.</p><label htmlFor="company-suggestion">Company name or ticker</label><div className="suggestion-input"><input id="company-suggestion" value={suggestion} onChange={e=>setSuggestion(e.target.value)} maxLength={200} placeholder="Company name or ticker" onKeyDown={e=>{if(e.key==='Enter'){e.preventDefault();addSuggestion();}}}/><button type="button" className="btn btn-secondary" onClick={addSuggestion} disabled={!suggestion.trim()}>Add Company</button></div>
    {suggestions.length>0&&<div className="selection-chips">{suggestions.map(s=><button type="button" key={s} onClick={()=>setSuggestions(prev=>prev.filter(x=>x!==s))} aria-label={'Remove suggestion '+s}>{s} ×</button>)}</div>}
    {choiceError&&<p id="company-choice-error" className="selection-error" role="alert">{choiceError}</p>}
   </div>
   <label htmlFor="management-questions">What would you like to ask management? (optional)</label><textarea id="management-questions" rows={3} maxLength={2000} value={questions} onChange={e=>setQuestions(e.target.value)}/>
   <label className="selection-trap" aria-hidden="true">Leave blank<input tabIndex={-1} autoComplete="off" value={trap} onChange={e=>setTrap(e.target.value)}/></label>
   <p className="inline-note">We'll use your email to follow up on the January event. If a meeting is arranged, we may share your name, email and relevant questions with the company involved. Submitting a request does not automatically subscribe you to unrelated marketing emails. <a href="/privacy/">Privacy Policy</a></p>
   <button className="btn btn-primary" disabled={busy} type="submit">{busy?'Submitting…':'Submit My Requests'}</button>{message&&<p className="event-form-status" role="alert">{message}</p>}
 </form>;
}
