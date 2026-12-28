import {adminJson,isAdmin} from '@/lib/conference-admin-auth.js';
import {getAdminEvent} from '@/lib/conference-admin-events.js';
import {registrationPaths,readRegistrationRecords,exportRows,csvText} from '@/lib/conference-admin-data.js';
export const dynamic='force-dynamic';
export const maxDuration=60;
export async function GET(request){
 if(!isAdmin(request))return adminJson(401,{message:'Please sign in.'});
 const event=new URL(request.url).searchParams.get('event');if(!getAdminEvent(event))return adminJson(400,{message:'Invalid event.'});
 try{
  const paths=await registrationPaths(event),records=await readRegistrationRecords(paths,event);
  return new Response(csvText(exportRows(event,records)),{headers:{'Content-Type':'text/csv; charset=utf-8','Content-Disposition':'attachment; filename="'+event+'-registrations.csv"','Cache-Control':'private, no-store','X-Content-Type-Options':'nosniff','X-Robots-Tag':'noindex, nofollow'}});
 }catch{return adminJson(503,{message:'Could not export all registrations.'});}
}
