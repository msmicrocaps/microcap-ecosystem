import test from 'node:test';
import assert from 'node:assert/strict';
import {decemberReplayData} from '../lib/december-replays.js';
import {upcomingEvents} from '../src/data/events.js';
import {POST as closed} from '../app/api/webinar-register/route.js';
test('only January and Florida upcoming',()=>assert.deepEqual(upcomingEvents.map(e=>e.id),['january-2027','february-2027']));
test('December embargo, explicit approval and archive integrity',()=>{
 const env={DECEMBER_PUBLIC_REPLAY_RELEASE_AT:'2026-12-27T10:00:00-05:00',DECEMBER_REPLAY_MANIFEST:JSON.stringify({'inx-v':{publicApproved:true,vimeoId:'123456'},syra:{publicApproved:false,vimeoId:'5678'}})};
 const before=decemberReplayData(Date.parse('2026-12-27T14:59:59Z'),env);
 assert.equal(before.sessions.length,12);assert.equal(before.availableCount,0);assert.ok(!JSON.stringify(before).includes('123456'));
 const after=decemberReplayData(Date.parse('2026-12-27T15:00:00Z'),env);assert.equal(after.availableCount,1);assert.deepEqual(after.archiveSessions[0].symbols,['INX.V','INXSF']);assert.equal(after.archiveSessions[0].category,'Company Presentations');
 assert.equal(decemberReplayData(Date.now(),{}).availableCount,0);
 assert.equal(decemberReplayData(Date.parse('2026-12-28'),{...env,DECEMBER_PUBLIC_REPLAY_RELEASE_AT:'2026-12-27'}).availableCount,0);
});
test('December registration endpoint closed',async()=>assert.equal((await closed()).status,410));
import {POST as interest} from '../app/api/event-interest/route.js';
test('interest rejects invalid input and requires private storage',async()=>{
 const request=(data)=>new Request('https://example.test/api/event-interest',{method:'POST',headers:{'Content-Type':'application/json','Origin':'https://example.test'},body:JSON.stringify(data)});
 const data={event_id:'february-2027',first_name:'Test',last_name:'Example',email:'TEST@example.test',role:'Company interested in presenting',likelihood:'Probably',src:'discord',phone:''};
 const old=process.env.BLOB_READ_WRITE_TOKEN;
 try{delete process.env.BLOB_READ_WRITE_TOKEN;assert.equal((await interest(request(data))).status,503);assert.equal((await interest(request({...data,event_id:'december-2026'}))).status,400);}
 finally{if(old!==undefined)process.env.BLOB_READ_WRITE_TOKEN=old;}
});

import {deduplicateCompanies,getJanuaryRoster} from '../lib/january-company-roster.js';
import {validateSelections,POST as pickCompanies} from '../app/api/company-selections/route.js';
import {GET as publicPdf} from '../app/api/research-pdf/route.js';
test('company roster deduplicates overlapping sources and ticker aliases',()=>{
 const rows=[{name:'Intouch Insight',ticker:'INX.V',aliases:['INXSF']},{name:'Intouch Insight Ltd.',ticker:'INXSF'},{name:'Another Company',ticker:'ABC'},{name:'Another Company',ticker:'ABC'}];
 const result=deduplicateCompanies(rows);
 assert.equal(result.length,2);assert.deepEqual(result.find(c=>c.ticker==='INX.V').aliases,['INXSF']);
 assert.equal(getJanuaryRoster({}).complete,true);
 assert.equal(getJanuaryRoster({JANUARY_COMPANY_ROSTER:JSON.stringify(rows)}).complete,true);
 assert.ok(getJanuaryRoster({JANUARY_COMPANY_ROSTER:JSON.stringify(rows)}).companies.some(c=>c.ticker==='ABC'));
});
test('January company survey validates email, multiple choices and suggestions',()=>{
 const roster=getJanuaryRoster({});const picks=validateSelections({email:'USER@example.test',selected:['SYRA','BOF','SYRA'],suggestions:['NEW','new',' Other company '],src:'x'},roster);
 assert.equal(picks.email,'user@example.test');assert.equal(picks.selected.length,2);assert.deepEqual(picks.suggestions,['NEW','Other company']);
 assert.equal(validateSelections({email:'bad',selected:['SYRA'],suggestions:[]},roster),null);
 assert.equal(validateSelections({email:'user@example.test',selected:['FAKE'],suggestions:[]},roster),null);
 assert.ok(validateSelections({email:'user@example.test',selected:[],suggestions:['My company']},roster));
 assert.equal(validateSelections({email:'user@example.test',selected:[],suggestions:[]},roster),null);
});
test('public December PDF route serves only explicit one-pagers without a password',async()=>{
 const realFetch=globalThis.fetch,oldHost=process.env.RESEARCH_BLOB_HOST,oldToken=process.env.BLOB_READ_WRITE_TOKEN;
 try{
  process.env.RESEARCH_BLOB_HOST='test.private.blob.vercel-storage.com';process.env.BLOB_READ_WRITE_TOKEN='test';
  globalThis.fetch=async(url,options)=>{assert.equal(url,'https://test.private.blob.vercel-storage.com/POWW.pdf');return new Response('%PDF-test',{headers:{'Content-Type':'application/pdf'}});};
  const res=await publicPdf(new Request('https://preview.example.test/api/research-pdf?symbol=POWW'));
  assert.equal(res.status,200);assert.equal(res.headers.get('Content-Type'),'application/pdf');
  assert.equal((await publicPdf(new Request('https://preview.example.test/api/research-pdf?symbol=conference-selections'))).status,404);
  assert.equal((await publicPdf(new Request('https://preview.example.test/api/research-pdf?symbol=..%2FPOWW'))).status,404);
 }finally{globalThis.fetch=realFetch;if(oldHost===undefined)delete process.env.RESEARCH_BLOB_HOST;else process.env.RESEARCH_BLOB_HOST=oldHost;if(oldToken===undefined)delete process.env.BLOB_READ_WRITE_TOKEN;else process.env.BLOB_READ_WRITE_TOKEN=oldToken;}
});
test('January API fails closed without private storage',async()=>{
 const old=process.env.BLOB_READ_WRITE_TOKEN;
 const req=()=>new Request('https://example.test/api/company-selections',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({email:'user@example.test',selected:['SYRA','BOF'],suggestions:['Example company'],src:'discord'})});
 try{delete process.env.BLOB_READ_WRITE_TOKEN;assert.equal((await pickCompanies(req())).status,503);}
 finally{if(old!==undefined)process.env.BLOB_READ_WRITE_TOKEN=old;}
});
