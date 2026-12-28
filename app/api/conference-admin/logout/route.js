import {adminCookie,adminJson,sameOrigin} from '@/lib/conference-admin-auth.js';
export async function POST(request){
 if(!sameOrigin(request))return adminJson(403,{message:'Invalid request.'});
 return adminJson(200,{ok:true},{'Set-Cookie':adminCookie('',request)});
}
