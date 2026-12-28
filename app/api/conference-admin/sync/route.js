import {adminJson,isAdmin,sameOrigin} from '@/lib/conference-admin-auth.js';
import {getAdminEvent} from '@/lib/conference-admin-events.js';
import {registrationPaths,readRegistrationRecords} from '@/lib/conference-admin-data.js';
import {sheetSyncConfigured,syncRegistrationSheet} from '@/lib/conference-admin-sheets.js';
export const maxDuration=60;
export async function POST(request){
 if(!isAdmin(request))return adminJson(401,{message:'Please sign in.'});
 if(!sameOrigin(request)||!request.headers.get('content-type')?.includes('application/json'))return adminJson(403,{message:'Invalid request.'});
 try{
  const {event}=await request.json();
  if(!getAdminEvent(event))return adminJson(400,{message:'Invalid event.'});
  if(!sheetSyncConfigured(event))return adminJson(503,{message:'Google Sheets is not connected for this event. CSV export is available.'});
  const records=await readRegistrationRecords(await registrationPaths(event),event);
  return adminJson(200,{ok:true,...await syncRegistrationSheet(event,records)});
 }catch{return adminJson(502,{message:'Could not sync the Google Sheet. Vercel registrations remain saved.'});}
}
