import { createSign } from 'node:crypto';
import {getAdminEvent} from './conference-admin-events.js';
import {exportRows} from './conference-admin-data.js';
const tokenEndpoint='https://oauth2.googleapis.com/token';
const scope='https://www.googleapis.com/auth/spreadsheets';

function configuration(event,env){
 const cfg=getAdminEvent(event), id=cfg?.sheetId||env[cfg?.sheetEnv];
 let account;try{account=JSON.parse(env.CONFERENCE_ADMIN_GOOGLE_SERVICE_ACCOUNT_JSON||'');}catch{}
 if(env.VERCEL_ENV!=='production'||!cfg||!id||!/^[A-Za-z0-9_-]{20,}$/.test(id)||account?.type!=='service_account'||!account.client_email?.endsWith('.iam.gserviceaccount.com')||!account.private_key?.includes('BEGIN PRIVATE KEY'))return null;
 return {id,account,tabName:cfg.sheetTab||'Vercel Registrations'};
}
export const sheetSyncConfigured=(event,env=process.env)=>!!configuration(event,env);
export async function syncRegistrationSheet(event,records,env=process.env,request=fetch){
 const config=configuration(event,env);if(!config)throw Error('Google Sheets connection is not configured.');
 const {id,account,tabName}=config, now=Math.floor(Date.now()/1000);
 const enc=obj=>Buffer.from(JSON.stringify(obj)).toString('base64url');
 const unsigned=enc({alg:'RS256',typ:'JWT'})+'.'+enc({iss:account.client_email,scope,aud:tokenEndpoint,iat:now,exp:now+300});
 const assertion=unsigned+'.'+createSign('RSA-SHA256').update(unsigned).end().sign(account.private_key).toString('base64url');
 const auth=await request(tokenEndpoint,{method:'POST',headers:{'Content-Type':'application/x-www-form-urlencoded'},body:new URLSearchParams({grant_type:'urn:ietf:params:oauth:grant-type:jwt-bearer',assertion}),cache:'no-store',signal:AbortSignal.timeout(15000)});
 if(!auth.ok)throw Error('Google authorization failed');
 const {access_token}=await auth.json();if(!access_token)throw Error('Google authorization failed');
 const api='https://sheets.googleapis.com/v4/spreadsheets/'+encodeURIComponent(id);
 const call=async(path,options={})=>{
  const r=await request(api+path,{...options,headers:{Authorization:'Bearer '+access_token,'Content-Type':'application/json'},signal:AbortSignal.timeout(30000),cache:'no-store'});
  if(!r.ok)throw Error('Google Sheets update failed');
  return r.json();
 };
 const rows=exportRows(event,records);
 const meta=await call('?fields=sheets(properties(sheetId,title,gridProperties))');
 // The fixed dedicated export tab is the only tab modified; never clear historical Sheet1.
 const existing=meta.sheets?.find(s=>s.properties.title===tabName)?.properties;
 const requests=[];
 let sheetId;
 if(existing){
  sheetId=existing.sheetId;
  const headers=await call('/values/'+encodeURIComponent("'"+tabName+"'!A1:Z1"));
  const priorHeaders=headers.values?.[0]||[];
  const firstNameAdded=['december-2026-one-on-ones','other-company-suggestions'].includes(event);
  const legacyHeaders=firstNameAdded?rows[0].filter(h=>h!=='First name'):[];
  if(priorHeaders.length&&JSON.stringify(priorHeaders)!==JSON.stringify(rows[0])&&!(firstNameAdded&&JSON.stringify(priorHeaders)===JSON.stringify(legacyHeaders)))throw Error('Existing export tab has unexpected headers.');
  if(existing.gridProperties.rowCount<rows.length||existing.gridProperties.columnCount<rows[0].length){
   requests.push({updateSheetProperties:{properties:{sheetId,gridProperties:{rowCount:Math.max(existing.gridProperties.rowCount,rows.length),columnCount:Math.max(existing.gridProperties.columnCount,rows[0].length)}},fields:'gridProperties(rowCount,columnCount)'}});
  }
 }else{
  const ids=new Set((meta.sheets||[]).map(s=>s.properties.sheetId));sheetId=1;while(ids.has(sheetId))sheetId++;
  requests.push({addSheet:{properties:{sheetId,title:tabName,gridProperties:{rowCount:Math.max(1000,rows.length),columnCount:Math.max(26,rows[0].length),frozenRowCount:1}}}});
 }
 // updateCells with a range clears trailing old values in our dedicated export tab,
 // writes strings literally (not formulas), and is atomic with the optional create.
 const rowCount=Math.max(rows.length,existing?.gridProperties?.rowCount||1000);
 const columnCount=Math.max(rows[0].length,existing?.gridProperties?.columnCount||26);
 requests.push({updateCells:{range:{sheetId,startRowIndex:0,endRowIndex:rowCount,startColumnIndex:0,endColumnIndex:columnCount},rows:rows.map(row=>({values:row.map(v=>({userEnteredValue:{stringValue:String(v??'')}}))})),fields:'userEnteredValue'}});
 await call(':batchUpdate',{method:'POST',body:JSON.stringify({requests})});
 return {count:records.length,tab:tabName,url:'https://docs.google.com/spreadsheets/d/'+id+'/edit#gid='+sheetId};
}
