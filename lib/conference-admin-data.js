import { list,get } from '@vercel/blob';
import { getAdminEvent,recordValue } from './conference-admin-events.js';
const UUID=/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
export const registrationEnvironment=(env=process.env)=>env.VERCEL_ENV==='production'?'production':'preview';
export async function registrationPaths(event,env=process.env,storage={list,get}){
 if(!getAdminEvent(event))throw Error('Unknown event');
 const token=env.BLOB_READ_WRITE_TOKEN, prefix='conference-registrations/'+registrationEnvironment(env)+'/'+event+'/';
 if(!token)throw Error('Storage unavailable');
 const results=[];let cursor;
 do{
  const page=await storage.list({token,prefix,limit:1000,...(cursor?{cursor}:{})});
  for(const b of page.blobs){
   if(!b.pathname.startsWith(prefix))continue;
   const [date,file,...rest]=b.pathname.slice(prefix.length).split('/');
   if(rest.length||!/^\d{4}-\d{2}-\d{2}$/.test(date)||!file?.endsWith('.json')||!UUID.test(file.slice(0,-5)))continue;
   results.push(b);
  }
  if(results.length>5000)throw Error('Too many records; contact administrator for a bulk export.');
  if(page.hasMore&&!page.cursor)throw Error('Incomplete list');
  cursor=page.hasMore?page.cursor:undefined;
 }while(cursor);
 return results.sort((a,b)=>new Date(b.uploadedAt)-new Date(a.uploadedAt)||b.pathname.localeCompare(a.pathname));
}
export async function readRegistrationRecords(paths,event,env=process.env,storage={list,get}){
 const rows=[];
 for(let i=0;i<paths.length;i+=15){
  const batch=await Promise.all(paths.slice(i,i+15).map(async b=>{
   const f=await storage.get(b.pathname,{access:'private',token:env.BLOB_READ_WRITE_TOKEN,useCache:false});
   if(f?.statusCode!==200||!f.stream||f.blob.pathname!==b.pathname)throw Error('Could not read registration');
   const r=JSON.parse(await new Response(f.stream).text());
   if(r.event_id!==event||r.environment!==registrationEnvironment(env)||!UUID.test(r.submission_id)||!b.pathname.endsWith('/'+r.submission_id+'.json'))throw Error('Unexpected registration record');
   return r;
  }));
  rows.push(...batch);
 }
 return rows;
}
export function exportRows(event,records){
 const columns=getAdminEvent(event).columns;
 return [columns.map(c=>c[1]),...records.map(r=>columns.map(c=>recordValue(r,c[0])))];
}
export function csvText(rows){
 const cell=value=>{let text=String(value??'');if(/^[\s]*[=+\-@]|^[\t\r\n]/.test(text))text="'"+text;return '"'+text.replaceAll('"','""')+'"';};
 return '\uFEFF'+rows.map(row=>row.map(cell).join(',')).join('\r\n')+'\r\n';
}
