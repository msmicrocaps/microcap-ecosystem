import test from 'node:test';
import assert from 'node:assert/strict';
import { appendRegistration, RegistrationConfigurationError } from '../lib/conference-registration-blob.js';

const host = 'test.private.blob.vercel-storage.com';
const env = { BLOB_READ_WRITE_TOKEN: 'local-test-only', RESEARCH_BLOB_HOST: host, VERCEL_ENV: 'production' };
const payloads = [
  {event_id:'december-2026-one-on-ones',email:'qa@example.test',selected:[{ticker:'ASYS',name:'Amtech Systems'}],src:'direct'},
  {event_id:'january-2027',email:'qa@example.test',selected:[{ticker:'BOF',name:'BranchOut Food'}],suggestions:['Another company'],src:'discord'},
  {event_id:'february-2027',email:'qa@example.test',first_name:'QA',last_name:'Test',phone:'+1 202 555 0100',role:'Investor',likelihood:'Probably',src:'x'}
];
function fixture() {
  const records = new Map();
  const storage = {
    async put(pathname,body,opts) {
      assert.equal(opts.access,'private');assert.equal(opts.allowOverwrite,false);assert.equal(opts.addRandomSuffix,false);
      assert.equal(opts.contentType,'application/json');assert.equal(opts.token,env.BLOB_READ_WRITE_TOKEN);
      assert.ok(!records.has(pathname));records.set(pathname,body);
      return {pathname,url:'https://'+host+'/'+pathname};
    },
    async get(pathname,opts) {
      assert.equal(opts.access,'private');assert.equal(opts.useCache,false);
      return {statusCode:200,blob:{pathname},stream:new Response(records.get(pathname)).body};
    }
  };
  return {records,storage};
}
test('each event and repeated submission gets a unique private record with all fields',async()=>{
  const {records,storage}=fixture();
  for(const p of payloads) for(let i=0;i<2;i++) {
    const r=await appendRegistration(p,env,storage);
    const [path,body]=[...records].at(-1);
    assert.match(path,new RegExp('^conference-registrations/production/'+p.event_id+'/[0-9-]+/'+r.submission_id+'\\.json$'));
    assert.ok(!path.includes(p.email));
    const stored=JSON.parse(body);assert.equal(stored.submission_id,r.submission_id);
    for(const k of Object.keys(p))assert.deepEqual(stored[k],p[k]);
    assert.equal(stored.environment,'production');assert.ok(Date.parse(stored.submitted_at)>0);
  }
  assert.equal(records.size,6);
  await appendRegistration(payloads[0],{...env,VERCEL_ENV:'preview'},storage);
  assert.match([...records].at(-1)[0],/^conference-registrations\/preview\//);
});
test('misconfigured, public, cross-store, wrong path or unconfirmed write cannot return success',async()=>{
  const {storage}=fixture(),p=payloads[0];
  await assert.rejects(appendRegistration(p,{},storage),RegistrationConfigurationError);
  await assert.rejects(appendRegistration(p,{...env,RESEARCH_BLOB_HOST:'test.public.blob.vercel-storage.com'},storage),RegistrationConfigurationError);
  await assert.rejects(appendRegistration({...p,event_id:'bad'},env,storage),RegistrationConfigurationError);
  await assert.rejects(appendRegistration(p,env,{...storage,put:async()=>({pathname:'wrong',url:'https://'+host+'/wrong'})}));
  await assert.rejects(appendRegistration(p,env,{...storage,get:async()=>null}));
  await assert.rejects(appendRegistration(p,env,{...storage,get:async(pathname)=>({statusCode:200,blob:{pathname},stream:new Response('incorrect').body})}));
});
