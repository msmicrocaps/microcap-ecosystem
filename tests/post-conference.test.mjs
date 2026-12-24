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
test('interest rejects invalid input and requires confirmed storage; source and role preserved',async()=>{
 const request=(data)=>new Request('https://example.test/api/event-interest',{method:'POST',headers:{'Content-Type':'application/json','Origin':'https://example.test'},body:JSON.stringify(data)});
 const data={event_id:'february-2027',first_name:'Test',last_name:'Example',email:'TEST@example.test',role:'Company interested in presenting',likelihood:'Probably',src:'discord',phone:''};
 const prevFetch=globalThis.fetch;const oldUrl=process.env.EVENT_INTEREST_SHEET_WEBHOOK,oldSecret=process.env.EVENT_INTEREST_SHEET_SECRET;
 try{
  delete process.env.EVENT_INTEREST_SHEET_WEBHOOK;delete process.env.EVENT_INTEREST_SHEET_SECRET;
  assert.equal((await interest(request(data))).status,503);
  assert.equal((await interest(request({...data,event_id:'december-2026'}))).status,400);
  process.env.EVENT_INTEREST_SHEET_WEBHOOK='https://example.test/webhook';process.env.EVENT_INTEREST_SHEET_SECRET='test-only';
  globalThis.fetch=async(url,options)=>{const body=JSON.parse(options.body);assert.equal(body.email,'test@example.test');assert.equal(body.src,'discord');assert.equal(body.role,'Company interested in presenting');assert.equal(body.event_id,'february-2027');return Response.json({ok:true});};
  assert.equal((await interest(request(data))).status,200);
  globalThis.fetch=async()=>Response.json({ok:false});assert.equal((await interest(request(data))).status,502);
 }finally{globalThis.fetch=prevFetch;if(oldUrl===undefined)delete process.env.EVENT_INTEREST_SHEET_WEBHOOK;else process.env.EVENT_INTEREST_SHEET_WEBHOOK=oldUrl;if(oldSecret===undefined)delete process.env.EVENT_INTEREST_SHEET_SECRET;else process.env.EVENT_INTEREST_SHEET_SECRET=oldSecret;}
});
