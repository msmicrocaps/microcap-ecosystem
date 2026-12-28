'use client';
import {useCallback,useEffect,useState} from 'react';
const base='/api/conference-admin';
async function call(path,options){
 const r=await fetch(base+path,{cache:'no-store',...options});
 const data=await r.json();if(!r.ok)throw Object.assign(new Error(data.message||'Request failed.'),{status:r.status});return data;
}
export default function AdminPanel(){
 const [data,setData]=useState(null),[checking,setChecking]=useState(true),[error,setError]=useState(''),[busy,setBusy]=useState(false),[username,setUsername]=useState(''),[password,setPassword]=useState(''),[message,setMessage]=useState(''),[sheetLink,setSheetLink]=useState('');
 const load=useCallback(async(event='',page=1)=>{
  setBusy(true);setError('');setMessage('');setSheetLink('');
  try{setData(await call('/records/?'+new URLSearchParams({event,page:String(page)})));}
  catch(e){if(e.status===401)setData(null);else setError(e.message);}
  finally{setChecking(false);setBusy(false);}
 },[]);
 useEffect(()=>{load();},[load]);
 const signIn=async e=>{e.preventDefault();setBusy(true);setError('');try{await call('/login/',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({username,password})});setPassword('');await load();}catch(e){setError(e.message);setBusy(false);}};
 const signOut=async()=>{setBusy(true);try{await call('/logout/',{method:'POST'});setData(null);setPassword('');setMessage('');setSheetLink('');}catch(e){setError(e.message);}finally{setBusy(false);}};
 const sync=async()=>{setBusy(true);setError('');setMessage('');setSheetLink('');try{const r=await call('/sync/',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({event:data.event})});setMessage('Synced '+r.count+' records to '+r.tab+'.');setSheetLink(r.url);}catch(e){setError(e.message);}finally{setBusy(false);}};
 if(checking)return <div className="shell admin-shell"><p>Loading…</p></div>;
 if(!data)return <div className="shell admin-shell"><section className="admin-login"><h1>Admin login</h1><p>Authorized conference team members only.</p><form onSubmit={signIn}><label>Username<input autoComplete="username" required value={username} onChange={e=>setUsername(e.target.value)}/></label><label>Password<input type="password" autoComplete="current-password" required value={password} onChange={e=>setPassword(e.target.value)}/></label><button className="btn btn-primary" disabled={busy}>{busy?'Signing in…':'Sign in'}</button></form>{error&&<p role="alert" className="admin-error">{error}</p>}</section></div>;
 const event=data.events.find(e=>e.id===data.event);
 const totalPages=Math.ceil(data.total/data.pageSize)||1;
 return <div className="shell admin-shell">
  <header className="admin-head"><div><h1>Conference registrations</h1><p>{data.environment==='production'?'Live submissions':'Preview submissions only'}</p></div><button className="btn btn-secondary btn-small" onClick={signOut} disabled={busy}>Sign out</button></header>
  <nav className="admin-tabs" aria-label="Registration forms">{data.events.map(e=><button key={e.id} type="button" className={e.id===data.event?'active':''} aria-current={e.id===data.event?'page':undefined} disabled={busy} onClick={()=>load(e.id)}>{e.title}</button>)}</nav>
  <section className="admin-records">
   <div className="admin-toolbar"><div><h2>{event.title}</h2><p>{data.total} submissions</p></div><div className="admin-actions"><button className="btn btn-secondary btn-small" onClick={()=>load(data.event,data.page)} disabled={busy}>Refresh</button><a className="btn btn-primary btn-small" href={base+'/export/?event='+encodeURIComponent(data.event)}>Export CSV</a><button className="btn btn-secondary btn-small" onClick={sync} disabled={busy||!data.syncConfigured}>Sync to Google Sheets</button></div></div>
   {!data.syncConfigured&&<p className="admin-muted">Google Sheets connection required. CSV export works now.</p>}
   {error&&<p role="alert" className="admin-error">{error}</p>}{message&&<p role="status">{message} {sheetLink&&<a href={sheetLink} target="_blank" rel="noopener noreferrer">Open Google Sheet</a>}</p>}
   <div className="admin-table-wrap"><table><thead><tr>{data.columns.map(c=><th key={c} scope="col">{c}</th>)}</tr></thead><tbody>{data.rows.map((r,i)=><tr key={r[1]||i}>{r.map((v,j)=><td key={j}>{v||'—'}</td>)}</tr>)}</tbody></table>{!data.rows.length&&<p className="admin-empty">No submissions yet.</p>}</div>
   <div className="admin-pagination"><span>Page {data.page} of {totalPages}</span><button className="btn btn-secondary btn-small" disabled={busy||data.page<=1} onClick={()=>load(data.event,data.page-1)}>Previous</button><button className="btn btn-secondary btn-small" disabled={busy||data.page>=totalPages} onClick={()=>load(data.event,data.page+1)}>Next</button></div>
  </section>
 </div>;
}
