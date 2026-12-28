import {adminJson,isAdmin} from '@/lib/conference-admin-auth.js';
import {adminEvents,getAdminEvent,recordValue} from '@/lib/conference-admin-events.js';
import {registrationPaths,readRegistrationRecords,registrationEnvironment} from '@/lib/conference-admin-data.js';
import {sheetSyncConfigured} from '@/lib/conference-admin-sheets.js';
export const dynamic='force-dynamic';
export async function GET(request){
 if(!isAdmin(request))return adminJson(401,{message:'Please sign in.'});
 const params=new URL(request.url).searchParams;
 const event=params.get('event')||adminEvents[0].id, config=getAdminEvent(event);
 if(!config)return adminJson(400,{message:'Invalid event.'});
 try{
  const paths=await registrationPaths(event);
  const page=Math.max(1,Math.min(Math.ceil(paths.length/50)||1,Number.parseInt(params.get('page')||'1',10)||1));
  const records=await readRegistrationRecords(paths.slice((page-1)*50,page*50),event);
  return adminJson(200,{events:adminEvents.map(e=>({id:e.id,title:e.title})),event,columns:config.columns.map(c=>c[1]),rows:records.map(r=>config.columns.map(c=>recordValue(r,c[0]))),total:paths.length,page,pageSize:50,environment:registrationEnvironment(),syncConfigured:sheetSyncConfigured(event)});
 }catch{return adminJson(503,{message:'Could not load registrations. No records were changed.'});}
}
