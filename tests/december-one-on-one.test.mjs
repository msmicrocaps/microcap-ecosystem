import test from 'node:test';
import assert from 'node:assert/strict';
import {conferenceNav,followUpEvents,pastEvents,upcomingEvents} from '../src/data/events.js';
import {decemberCompanies,decemberCampaignId} from '../lib/december-one-on-one-companies.js';
import {filterCompanies} from '../lib/company-selection-pagination.js';
import {POST,validateOneOnOneRequest} from '../app/api/one-on-one-requests/route.js';
import {appendRegistration,RegistrationConfigurationError,registrationSpreadsheets} from '../lib/conference-registration-sheets.js';
const sheet='december-test-spreadsheet-id-123456789';
const payload={email:'QA@example.test',selected:['ASYS','INXSF','INX.V','CANOF'],src:'discord'};
test('four navigation items, separate December follow-up campaign and January planning',()=>{
 assert.deepEqual(conferenceNav.map(n=>n.title),['Conferences','Post-Conference One-on-Ones','Archive','Our Products']);
 assert.equal(followUpEvents[0].id,'december-2026');assert.equal(conferenceNav[1].href,followUpEvents[0].followUpUrl);assert.equal(followUpEvents[0].requestUrl,conferenceNav[1].href+'#request-one-on-one');assert.ok(!pastEvents.some(e=>e.id==='december-2026'));assert.ok(upcomingEvents.some(e=>e.id==='january-2027'));
});
test('exactly eight companies; aliases searchable and normalized; arbitrary companies rejected',()=>{
 assert.deepEqual(decemberCompanies.map(c=>c.ticker),['ASYS','BOF','CANOF','ELWT','INX.V','POWW','SYRA','TGEN']);
 assert.equal(filterCompanies(decemberCompanies,'INXSF')[0].ticker,'INX.V');
 assert.equal(filterCompanies(decemberCompanies,'California')[0].ticker,'CANOF');
 const p=validateOneOnOneRequest(payload);assert.equal(p.event_id,decemberCampaignId);assert.equal(p.email,'qa@example.test');assert.deepEqual(p.selected.map(c=>c.ticker),['ASYS','INX.V','CANOF']);
 for(const bad of [{...payload,email:'invalid'},{...payload,selected:[]},{...payload,selected:['AAPL']},{...payload,bot_field:'spam'}])assert.equal(validateOneOnOneRequest(bad),null);
});
test('December lead destination is isolated and verified; no success on a missing or incorrect destination',async()=>{
 const env={DECEMBER_ONE_ON_ONE_SHEET_ID:sheet,EVENT_INTEREST_SHEET_WEBHOOK:'https://script.google.com/macros/s/test-hook/exec',EVENT_INTEREST_SHEET_SECRET:'test-secret-only-for-local-testing-1234'};
 const p=validateOneOnOneRequest(payload);
 const result=await appendRegistration(p,env,async(url,opts)=>{const data=JSON.parse(opts.body);assert.equal(data.event_id,decemberCampaignId);assert.equal(data.email,'qa@example.test');assert.equal(data.selected.length,3);return Response.json({ok:true,event_id:data.event_id,spreadsheetId:sheet,submission_id:data.submission_id,row:2});});
 assert.equal(result.row,2);
 await assert.rejects(appendRegistration(p,{...env,DECEMBER_ONE_ON_ONE_SHEET_ID:registrationSpreadsheets['january-2027']}),RegistrationConfigurationError);
 await assert.rejects(appendRegistration(p,env,async(url,opts)=>{const data=JSON.parse(opts.body);return Response.json({ok:true,event_id:data.event_id,spreadsheetId:registrationSpreadsheets['february-2027'],submission_id:data.submission_id,row:2});}));
});
test('API rejects invalid requests and fails closed without storage',async()=>{
 const original=process.env.DECEMBER_ONE_ON_ONE_SHEET_ID;delete process.env.DECEMBER_ONE_ON_ONE_SHEET_ID;
 const request=body=>new Request('https://example.test/api/one-on-one-requests',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(body)});
 try{assert.equal((await POST(request(payload))).status,503);assert.equal((await POST(request({...payload,selected:['AAPL']}))).status,400);}
 finally{if(original!==undefined)process.env.DECEMBER_ONE_ON_ONE_SHEET_ID=original;}
});
