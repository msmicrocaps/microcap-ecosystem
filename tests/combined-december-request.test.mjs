import test from 'node:test';
import assert from 'node:assert/strict';
import {randomUUID} from 'node:crypto';
import {validateCombinedRequest} from '../lib/combined-december-request.js';
import {handleDecemberRequest} from '../lib/december-request-handler.js';
import {getAdminEvent,recordValue} from '../lib/conference-admin-events.js';
const base={first_name:' Ada ',email:'QA@example.test',selected:['ASYS','INXSF','INX.V'],suggestions:['XYZ','xyz',' Other Company '],src:'direct'};
test('combined form supports selected teams, suggestions, or both; name is validated',()=>{
 const both=validateCombinedRequest(base);
 assert.equal(both.length,2);
 assert.equal(both[0].event_id,'december-2026-one-on-ones');assert.deepEqual(both[0].selected.map(c=>c.ticker),['ASYS','INX.V']);
 assert.equal(both[1].event_id,'other-company-suggestions');assert.deepEqual(both[1].suggestions,['XYZ','Other Company']);
 for(const r of both){assert.equal(r.first_name,'Ada');assert.equal(r.email,'qa@example.test');assert.ok(getAdminEvent(r.event_id).columns.some(c=>c[0]==='first_name'));assert.equal(recordValue(r,'first_name'),'Ada');}
 assert.equal(validateCombinedRequest({...base,selected:[]}).length,1);assert.equal(validateCombinedRequest({...base,suggestions:[]}).length,1);
 for(const bad of [{...base,first_name:' '},{...base,email:'bad'},{...base,selected:[],suggestions:[]},{...base,selected:['not-real']},{...base,suggestions:['x'.repeat(201)]}])assert.equal(validateCombinedRequest(bad),null);
});
test('one shared retry key writes both lists without duplicate records after a partial failure',async()=>{
 const id=new Date().toISOString().slice(0,10)+'/'+randomUUID(),saved=new Map();let fail=true;
 const append=async(record,env,storage,key)=>{assert.equal(key,id);if(record.event_id==='other-company-suggestions'&&fail){fail=false;throw Error('temporary');}saved.set(record.event_id+'/'+key,record);};
 const req=()=>new Request('https://example.test/api/conference-meeting-requests',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({...base,request_id:id})});
 assert.equal((await handleDecemberRequest(req(),validateCombinedRequest,{requireRequestId:true,append})).status,502);assert.equal(saved.size,1);
 assert.equal((await handleDecemberRequest(req(),validateCombinedRequest,{requireRequestId:true,append})).status,200);assert.equal(saved.size,2);
});
