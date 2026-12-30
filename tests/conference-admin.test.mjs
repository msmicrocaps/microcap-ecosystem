import test from 'node:test';
import assert from 'node:assert/strict';
import {scryptSync} from 'node:crypto';
import {verifyAdmin,adminSession,validateAdminSession,isAdmin,reserveLoginAttempt,sameOrigin} from '../lib/conference-admin-auth.js';
import {adminEvents,recordValue} from '../lib/conference-admin-events.js';
import {registrationPaths,readRegistrationRecords,csvText,exportRows} from '../lib/conference-admin-data.js';
import {sheetSyncConfigured} from '../lib/conference-admin-sheets.js';
const salt='11'.repeat(16), pw='test-only-long-password';
const env={CONFERENCE_ADMIN_USERNAME:'qa',CONFERENCE_ADMIN_PASSWORD_HASH:salt+':'+scryptSync(pw,Buffer.from(salt,'hex'),32).toString('hex'),CONFERENCE_ADMIN_SESSION_SECRET:'x'.repeat(48),BLOB_READ_WRITE_TOKEN:'mock',VERCEL_ENV:'production'};
test('login hash and expiring signed session, no access for tampered or missing credentials',()=>{
 assert.equal(verifyAdmin('qa',pw,env),true);assert.equal(verifyAdmin('qa','wrong',env),false);assert.equal(verifyAdmin('other',pw,env),false);
 assert.equal(verifyAdmin('qa',pw,{}),false);
 const now=Date.now(), cookie=adminSession(env,now);assert.equal(validateAdminSession(cookie,env,now),true);assert.equal(validateAdminSession(cookie+'x',env,now),false);assert.equal(validateAdminSession(cookie,env,now+4*60*60*1000),false);
 assert.equal(isAdmin(new Request('https://example.test'),env),false);assert.equal(isAdmin(new Request('https://example.test',{headers:{cookie:'conference_admin_session='+cookie}}),env),true);
 assert.equal(sameOrigin(new Request('https://example.test',{headers:{origin:'https://evil.test'}})),false);
});
test('distributed login attempts are bounded',async()=>{
 const files=new Set(), storage={list:async({prefix})=>({blobs:[...files].filter(p=>p.startsWith(prefix)).map(pathname=>({pathname}))}),put:async(path)=>{if(files.has(path))throw Error('already exists');files.add(path);}};
 const req=new Request('https://example.test',{headers:{'x-vercel-forwarded-for':'192.0.2.1'}});
 for(let i=0;i<5;i++)assert.equal(await reserveLoginAttempt(req,env,storage,0),true);
 assert.equal(await reserveLoginAttempt(req,env,storage,0),false);
 assert.equal(await reserveLoginAttempt(req,env,storage,600000),true);
});
test('event-specific CSV values and formula injection protection',()=>{
 const p={email:'qa@example.test',selected:[{ticker:'ASYS',name:'Amtech Systems'}],suggestions:['=HYPERLINK("bad")'],submission_id:'a'};
 assert.equal(adminEvents.length,4);assert.equal(recordValue(p,'tickers'),'ASYS');
 const csv=csvText(exportRows('january-2027',[p]));assert.ok(csv.includes('Amtech Systems'));assert.ok(csv.includes("'=HYPERLINK"));assert.ok(csv.includes('""bad""'));assert.ok(csvText([['+1 202 555 0100']]).includes("'+1"));
 assert.equal(sheetSyncConfigured('january-2027',env),false);
});
test('private records read only under selected event and environment',async()=>{
 const event='january-2027',id='12345678-abcd-abcd-abcd-123456789012',path='conference-registrations/production/'+event+'/2026-12-28/'+id+'.json';
 const storage={list:async({prefix})=>{assert.equal(prefix,'conference-registrations/production/'+event+'/');return {blobs:[{pathname:path,uploadedAt:new Date()},{pathname:'conference-registrations/production/other/file.json'}],hasMore:false};},get:async(p,opts)=>{assert.equal(opts.access,'private');assert.equal(p,path);return {statusCode:200,blob:{pathname:p},stream:new Response(JSON.stringify({event_id:event,environment:'production',submission_id:id,email:'qa@example.test'})).body};}};
 const paths=await registrationPaths(event,env,storage);assert.equal(paths.length,1);
 assert.equal((await readRegistrationRecords(paths,event,env,storage))[0].email,'qa@example.test');
 await assert.rejects(registrationPaths('arbitrary',env,storage));
});
