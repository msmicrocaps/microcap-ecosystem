'use client';
import {useMemo,useState,useEffect} from 'react';
import {filterCompanies,paginateCompanies} from '../../lib/company-selection-pagination.js';
export default function CompanySelectionForm({companies,complete}){
 const [search,setSearch]=useState(''),[email,setEmail]=useState(''),[selected,setSelected]=useState([]),[suggestion,setSuggestion]=useState(''),[suggestions,setSuggestions]=useState([]),[busy,setBusy]=useState(false),[done,setDone]=useState(false),[message,setMessage]=useState(''),[src,setSrc]=useState(''),[trap,setTrap]=useState('');
 useEffect(()=>setSrc(new URLSearchParams(window.location.search).get('src')||''),[]);
 const [page,setPage]=useState(1);
 const matching=useMemo(()=>filterCompanies(companies,search),[companies,search]);
 const {items:visible,currentPage,pageCount,start,end}=paginateCompanies(matching,page);
 function searchCompanies(value){setSearch(value);setPage(1);}
 const toggle=t=>setSelected(prev=>prev.includes(t)?prev.filter(x=>x!==t):[...prev,t]);
 function addSuggestion(){const value=suggestion.trim();if(value&&!suggestions.some(v=>v.toLowerCase()===value.toLowerCase()))setSuggestions(prev=>[...prev,value]);setSuggestion('');}
 async function submit(e){e.preventDefault();if(busy)return;const custom=[...suggestions];if(suggestion.trim()&&!custom.some(v=>v.toLowerCase()===suggestion.trim().toLowerCase()))custom.push(suggestion.trim());if(!selected.length&&!custom.length){setMessage('Select at least one company or suggest another company.');return;}
 setBusy(true);setMessage('');try{const r=await fetch('/api/company-selections',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({email,selected,suggestions:custom,src,bot_field:trap})});const data=await r.json();if(!r.ok||!data.ok)throw Error(data.message||'Could not save your selections. Please try again.');setDone(true);}catch(err){setMessage(err.message||'Could not save your selections. Please try again.');}finally{setBusy(false);}}
 if(done)return <section role="status" className="event-card selection-success"><h2>Thank you for your selections.</h2><p>We've received your input and will use it to plan the January event. No meeting or company participation is confirmed.</p><a className="btn btn-primary" href="/conferences/">View Upcoming Conferences →</a></section>;
 return <form className="event-card selection-form" onSubmit={submit}>
   <label htmlFor="selection-email">Email address <span aria-hidden="true">*</span></label><input id="selection-email" type="email" required maxLength={180} autoComplete="email" value={email} onChange={e=>setEmail(e.target.value)} placeholder="you@example.com"/>
   <div className="selection-section">
    <div className="selection-heading"><h2>Choose companies</h2><span className="chip" aria-live="polite">{selected.length} selected</span></div>
    {!complete&&<p className="inline-note">The complete portfolio and index company list is being prepared. You can select from these past conference companies or suggest any company below.</p>}
    <label htmlFor="company-search">Search by company name or ticker</label><input id="company-search" type="search" value={search} onChange={e=>searchCompanies(e.target.value)} placeholder="Search companies or tickers…"/>
    {selected.length>0&&<div className="selection-chips" aria-label="Selected companies">{companies.filter(c=>selected.includes(c.ticker)).map(c=><button type="button" key={c.ticker} onClick={()=>toggle(c.ticker)} aria-label={'Remove '+c.name}>{c.ticker} ×</button>)}</div>}
    <fieldset className="company-checkbox-list"><legend className="sr-only">Companies available for selection</legend>{visible.map(c=><label key={c.ticker} className={'company-option'+(selected.includes(c.ticker)?' selected':'')}><input type="checkbox" checked={selected.includes(c.ticker)} onChange={()=>toggle(c.ticker)}/><span><strong>{c.name}</strong>{(c.name!==c.ticker||c.aliases.length>0)&&<small>{[c.ticker,...c.aliases].join(' · ')}</small>}</span></label>)}{!visible.length&&<p className="selection-empty">No matches. Suggest a company below.</p>}</fieldset>
    <div className="company-pagination" role="group" aria-label="Company list pagination">
     <p className="inline-note" aria-live="polite">{matching.length?`Showing ${start}–${end} of ${matching.length} companies`:'0 companies found'}{matching.length!==companies.length?` (${companies.length} total)`:''}</p>
     {pageCount>1&&<div className="company-pagination-controls">
      <button type="button" className="btn btn-secondary" disabled={currentPage===1} onClick={()=>setPage(currentPage-1)}>Previous</button>
      <label className="company-page-label">Page <select aria-label="Company list page" value={currentPage} onChange={e=>setPage(Number(e.target.value))}>{Array.from({length:pageCount},(_,i)=><option key={i+1} value={i+1}>{i+1}</option>)}</select> of {pageCount}</label>
      <button type="button" className="btn btn-secondary" disabled={currentPage===pageCount} onClick={()=>setPage(currentPage+1)}>Next</button>
     </div>}
    </div>
   </div>
   <div className="selection-section"><h2>Suggest a company</h2><p>Enter a company name or ticker not in the list. You can add more than one.</p><label htmlFor="company-suggestion">Company name or ticker</label><div className="suggestion-input"><input id="company-suggestion" value={suggestion} onChange={e=>setSuggestion(e.target.value)} maxLength={200} placeholder="Company name or ticker" onKeyDown={e=>{if(e.key==='Enter'){e.preventDefault();addSuggestion();}}}/><button type="button" className="btn btn-secondary" onClick={addSuggestion} disabled={!suggestion.trim()}>Add</button></div>
    {suggestions.length>0&&<div className="selection-chips">{suggestions.map(s=><button type="button" key={s} onClick={()=>setSuggestions(prev=>prev.filter(x=>x!==s))} aria-label={'Remove suggestion '+s}>{s} ×</button>)}</div>}
   </div>
   <label className="selection-trap" aria-hidden="true">Leave blank<input tabIndex={-1} autoComplete="off" value={trap} onChange={e=>setTrap(e.target.value)}/></label>
   <p className="inline-note">Your selections help us plan the event. They do not guarantee a meeting or confirm company participation. We will use your email for event planning and updates. <a href="/privacy/">Privacy Policy</a></p>
   <button className="btn btn-primary" disabled={busy} type="submit">{busy?'Submitting…':'Submit My Selections'}</button>{message&&<p className="event-form-status" role="alert">{message}</p>}
 </form>;
}
