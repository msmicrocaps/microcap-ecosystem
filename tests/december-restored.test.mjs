import test from 'node:test';
import assert from 'node:assert/strict';
import {randomUUID} from 'node:crypto';
import {validateOneOnOneRequest} from '../app/api/one-on-one-requests/route.js';
import {validateOtherSuggestions} from '../app/api/other-company-suggestions/route.js';
import {appendRegistration} from '../lib/conference-registration-blob.js';
import {getAdminEvent} from '../lib/conference-admin-events.js';
const email='qa@example.test';
test('December requests accept only the eight participants; other suggestions are distinct',()=>{
 const p=validateOneOnOneRequest({email,selected:['ASYS','INXSF','INX.V','CNO.V','CANOF']});
 assert.equal(p.event_id,'december-2026-one-on-ones');assert.deepEqual(p.selected.map(c=>c.ticker),['ASYS','INX.V','CANOF']);
 assert.equal(validateOneOnOneRequest({email,selected:['AAPL']}),null);
 assert.equal(validateOneOnOneRequest({email,selected:[]}),null);
 assert.equal(validateOneOnOneRequest({email,selected:['ASYS'],suggestions:['Other']}),null);
 const other=validateOtherSuggestions({email,suggestions:['XYZ','xyz','Another Company']});
 assert.equal(other.event_id,'other-company-suggestions');assert.deepEqual(other.suggestions,['XYZ','Another Company']);
 assert.equal(validateOtherSuggestions({email,suggestions:[],selected:['ASYS']}),null);
 assert.notEqual(getAdminEvent(p.event_id).sheetTab,getAdminEvent(other.event_id).sheetTab);
 assert.ok(getAdminEvent('january-2027').title.includes('Historical'));
});
test('both forms preserve private records and retry is idempotent',async()=>{
 const host='test.private.blob.vercel-storage.com',env={BLOB_READ_WRITE_TOKEN:'test',RESEARCH_BLOB_HOST:host,VERCEL_ENV:'preview'},records=new Map();
 const storage={put:async(path,body)=>{if(records.has(path))throw Error('exists');records.set(path,body);return {pathname:path,url:'https://'+host+'/'+path};},get:async(path)=>records.has(path)?{statusCode:200,blob:{pathname:path},stream:new Response(records.get(path)).body}:null};
 for(const p of [validateOneOnOneRequest({email,selected:['TGEN','ASYS']}),validateOtherSuggestions({email,suggestions:['QA Custom 1','QA Custom 2']})]){
  const key=new Date().toISOString().slice(0,10)+'/'+randomUUID();const [a,b]=await Promise.all([appendRegistration(p,env,storage,key),appendRegistration(p,env,storage,key)]);assert.equal(a.submission_id,b.submission_id);
 }
 assert.equal(records.size,2);assert.ok([...records.keys()].some(p=>p.includes('/december-2026-one-on-ones/')));assert.ok([...records.keys()].some(p=>p.includes('/other-company-suggestions/')));
});
