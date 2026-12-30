import test from 'node:test';
import assert from 'node:assert/strict';
import {randomUUID} from 'node:crypto';
import {validateSelections} from '../app/api/company-selections/route.js';
import {appendRegistration} from '../lib/conference-registration-blob.js';
import {getJanuaryRoster} from '../lib/january-company-roster.js';
import {featuredCompanies} from '../lib/january-campaign.js';
const roster=getJanuaryRoster({});
const base={email:'qa@example.test',selected:[],suggestions:[]};
test('featured eight, custom only, mixed selections and optional fields',()=>{
 assert.deepEqual(featuredCompanies(roster.companies).map(c=>c.ticker),['ASYS','BOF','CNO.V','ELWT','INX.V','POWW','SYRA','TGEN']);
 assert.equal(validateSelections({...base,selected:['TGEN']},roster).event_id,'january-2027');
 assert.deepEqual(validateSelections({...base,suggestions:['Custom QA Ltd','custom qa ltd']},roster).suggestions,['Custom QA Ltd']);
 const mixed=validateSelections({...base,selected:['ASYS','INXSF','INX.V'],suggestions:['New test co','Other test co','INXSF'],full_name:'QA',investor_type:'Individual investor',questions:'Question?',src:'discord',utm_campaign:'january'},roster);
 assert.deepEqual(mixed.selected.map(c=>c.ticker),['ASYS','INX.V']);assert.deepEqual(mixed.suggestions,['New test co','Other test co']);assert.equal(mixed.full_name,'QA');assert.equal(mixed.investor_type,'Individual investor');assert.equal(mixed.questions,'Question?');assert.equal(mixed.utm_campaign,'january');assert.equal(validateSelections(base,roster),null);
});
test('retry and simultaneous double submit persist only one record and do not overwrite different content',async()=>{
 const host='test.private.blob.vercel-storage.com',env={BLOB_READ_WRITE_TOKEN:'test',RESEARCH_BLOB_HOST:host,VERCEL_ENV:'preview'},records=new Map();
 const storage={put:async(path,body)=>{if(records.has(path))throw Error('exists');records.set(path,body);return {pathname:path,url:'https://'+host+'/'+path};},get:async(path)=>records.has(path)?{statusCode:200,blob:{pathname:path},stream:new Response(records.get(path)).body}:null};
 const requestId=new Date().toISOString().slice(0,10)+'/'+randomUUID();
 const p=validateSelections({...base,selected:['TGEN']},roster);
 const [a,b]=await Promise.all([appendRegistration(p,env,storage,requestId),appendRegistration(p,env,storage,requestId)]);
 assert.equal(a.submission_id,b.submission_id);assert.equal(records.size,1);assert.match([...records.keys()][0],/preview\/january-2027\//);
 await assert.rejects(appendRegistration({...p,email:'other@example.test'},env,storage,requestId));assert.equal(records.size,1);
});
