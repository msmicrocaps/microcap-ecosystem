import {adminConfigured,adminCookie,adminJson,adminSession,reserveLoginAttempt,sameOrigin,verifyAdmin} from '@/lib/conference-admin-auth.js';
export const runtime='nodejs';
export async function POST(request){
 if(!sameOrigin(request)||!request.headers.get('content-type')?.includes('application/json'))return adminJson(403,{message:'Invalid request.'});
 if(!adminConfigured())return adminJson(503,{message:'Admin access is not configured.'});
 try{
  const text=await request.text();if(text.length>2000)return adminJson(400,{message:'Invalid request.'});
  const {username,password}=JSON.parse(text);
  if(!await reserveLoginAttempt(request))return adminJson(429,{message:'Too many attempts. Try again in ten minutes.'});
  if(!verifyAdmin(username,password))return adminJson(401,{message:'Incorrect username or password.'});
  return adminJson(200,{ok:true},{'Set-Cookie':adminCookie(adminSession(),request)});
 }catch{return adminJson(503,{message:'Login temporarily unavailable.'});}
}
