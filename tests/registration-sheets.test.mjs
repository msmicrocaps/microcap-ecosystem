import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {runInNewContext} from 'node:vm';
import {registrationSpreadsheets} from '../lib/conference-registration-sheets.js';

// Execute the deployed Apps Script source with mock Sheets/Lock services.
function fixture() {
 const decemberId = "december-test-spreadsheet-id-123456789";
 const sheets = new Map([...Object.values(registrationSpreadsheets),decemberId].map(id=>[id,[]]));
 let locked=false;
 const secret='test-secret-for-mock-google-sheets-1234';
 const context={
  PropertiesService:{getScriptProperties:()=>({getProperty:key=>key==="EVENT_INTEREST_SHEET_SECRET"?secret:key==="DECEMBER_ONE_ON_ONE_SHEET_ID"?decemberId:null})},
  ContentService:{MimeType:{JSON:'JSON'},createTextOutput:text=>({setMimeType:()=>JSON.parse(text)})},
  LockService:{getScriptLock:()=>({waitLock:()=>{assert.equal(locked,false);locked=true;},hasLock:()=>locked,releaseLock:()=>{locked=false;}})},
  SpreadsheetApp:{flush:()=>{},openById:id=>{
   const rows=sheets.get(id);assert.ok(rows);
   return {getId:()=>id,getSheetByName:name=>{assert.equal(name,'Sheet1');return {
    getLastRow:()=>rows.length,getMaxRows:()=>1000,appendRow:row=>rows.push(Array.from(row)),setFrozenRows:n=>assert.equal(n,1),
    getRange:(row,col,count,width)=>({getValues:()=>[rows[row-1]?.slice(col-1,col-1+width)||[]],setNumberFormat:format=>assert.equal(format,'@'),setValues:([values])=>{assert.equal(row,rows.length+1);rows.push(Array.from(values,v=>String(v).replace(/^'/,'')));},getDisplayValues:()=>[rows[row-1].slice(col-1,col-1+width)]})
   };}};
  }}
 };
 runInNewContext(readFileSync(new URL('../scripts/event-interest-sheet.gs',import.meta.url),'utf8'),context);
 const submit=p=>context.doPost({postData:{contents:JSON.stringify({secret,submitted_at:'2027-01-01T12:00:00Z',environment:'preview',src:'discord',...p})}});
 return {sheets,submit,decemberId};
}

test('Apps Script routes each event to its own spreadsheet and appends each successful submission',()=>{
 const {sheets,submit}=fixture();
 const jan={event_id:'january-2027',email:'qa@example.test',selected:[{ticker:'SYRA',name:'Syra Health'},{ticker:'BOF',name:'BranchOut Food'}],suggestions:['=test formula','Example custom company']};
 const feb={event_id:'february-2027',email:'qa@example.test',first_name:'Test',last_name:'Attendee',phone:'+1 202 555 0100',likelihood:'Probably',role:'Investor'};
 for(let n=1;n<=2;n++){
  const j=submit({...jan,submission_id:'jan-'+n}),f=submit({...feb,submission_id:'feb-'+n});
  assert.equal(j.ok,true);assert.equal(j.spreadsheetId,registrationSpreadsheets['january-2027']);assert.equal(j.row,n+1);
  assert.equal(f.ok,true);assert.equal(f.spreadsheetId,registrationSpreadsheets['february-2027']);assert.equal(f.row,n+1);
 }
 const j=sheets.get(registrationSpreadsheets['january-2027']),f=sheets.get(registrationSpreadsheets['february-2027']);
 assert.equal(j.length,3);assert.equal(f.length,3);
 assert.deepEqual(j[1],['2027-01-01T12:00:00Z','jan-1','january-2027','qa@example.test','SYRA\nBOF','Syra Health\nBranchOut Food','=test formula\nExample custom company','discord','preview']);
 assert.deepEqual(f[1],['2027-01-01T12:00:00Z','feb-1','february-2027','Test','Attendee','qa@example.test','+1 202 555 0100','Probably','Investor','discord','preview']);
 assert.equal(submit({...jan,submission_id:'blocked',secret:'wrong'}).ok,false);
 assert.equal(submit({...feb,submission_id:'wrong-event',event_id:'december-2026'}).ok,false);
 assert.equal(j.length,3);assert.equal(f.length,3);
});

test('December Apps Script writes one row to its dedicated sheet, retains full selections, and rejects other companies',()=>{
 const {sheets,submit,decemberId}=fixture();
 const payload={event_id:'december-2026-one-on-ones',email:'qa@example.test',submission_id:'dec-001',selected:[{ticker:'ASYS',name:'Amtech Systems'},{ticker:'INX.V',name:'Intouch Insight'}]};
 const result=submit(payload);assert.equal(result.ok,true);assert.equal(result.spreadsheetId,decemberId);assert.equal(result.row,2);
 assert.deepEqual(sheets.get(decemberId)[1],['2027-01-01T12:00:00Z','dec-001','december-2026-one-on-ones','qa@example.test','ASYS\nINX.V','Amtech Systems\nIntouch Insight','discord','preview']);
 assert.equal(submit({...payload,selected:[{ticker:'AAPL',name:'Apple'}]}).ok,false);
 assert.equal(sheets.get(registrationSpreadsheets['january-2027']).length,0);
 assert.equal(sheets.get(registrationSpreadsheets['february-2027']).length,0);
});
