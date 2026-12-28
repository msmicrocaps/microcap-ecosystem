import { createHmac, randomBytes, scryptSync, timingSafeEqual } from 'node:crypto';
import { put, list } from '@vercel/blob';
const cookieName='conference_admin_session', duration=4*60*60;
const hmac=(value,secret)=>createHmac('sha256',secret).update(value).digest('base64url');
export function adminConfigured(env=process.env){
 return /^[a-f0-9]{32}:[a-f0-9]{64}$/.test(env.CONFERENCE_ADMIN_PASSWORD_HASH||'')&&
  !!env.CONFERENCE_ADMIN_USERNAME&&String(env.CONFERENCE_ADMIN_SESSION_SECRET||'').length>=43&&!!env.BLOB_READ_WRITE_TOKEN;
}
const same=(a,b)=>{const x=Buffer.from(a),y=Buffer.from(b);return x.length===y.length&&timingSafeEqual(x,y);};
export function verifyAdmin(username,password,env=process.env){
 if(!adminConfigured(env)||typeof username!=='string'||typeof password!=='string'||username.length>128||password.length>256)return false;
 const [salt,hash]=env.CONFERENCE_ADMIN_PASSWORD_HASH.split(':');
 const provided=scryptSync(password,Buffer.from(salt,'hex'),32).toString('hex');
 return same(provided,hash)&&same(hmac(username,env.CONFERENCE_ADMIN_SESSION_SECRET),hmac(env.CONFERENCE_ADMIN_USERNAME,env.CONFERENCE_ADMIN_SESSION_SECRET));
}
export function adminSession(env=process.env,now=Date.now()){
 const body=Buffer.from(JSON.stringify({aud:'conference-admin',exp:Math.floor(now/1000)+duration,nonce:randomBytes(16).toString('hex')})).toString('base64url');
 return body+'.'+hmac(body,env.CONFERENCE_ADMIN_SESSION_SECRET);
}
export function validateAdminSession(token,env=process.env,now=Date.now()){
 if(!adminConfigured(env)||!token||token.length>1000)return false;
 try{const [body,sig,...rest]=token.split('.');if(rest.length||!body||!sig||!same(sig,hmac(body,env.CONFERENCE_ADMIN_SESSION_SECRET)))return false;
 const p=JSON.parse(Buffer.from(body,'base64url').toString());return p.aud==='conference-admin'&&Number.isSafeInteger(p.exp)&&p.exp>Math.floor(now/1000)&&p.exp<=Math.floor(now/1000)+duration;
 }catch{return false;}
}
export function isAdmin(request,env=process.env){
 const token=(request.headers.get('cookie')||'').split(';').map(v=>v.trim()).find(v=>v.startsWith(cookieName+'='))?.slice(cookieName.length+1);
 return validateAdminSession(token,env);
}
export function adminCookie(token='',request){
 const secure=new URL(request.url).protocol==='https:'||process.env.NODE_ENV==='production';
 return cookieName+'='+token+'; Path=/; HttpOnly; SameSite=Strict; Max-Age='+(token?duration:0)+(secure?'; Secure':'');
}
export function sameOrigin(request){return request.headers.get('origin')===new URL(request.url).origin;}
export function adminJson(status,body,extra={}){
 return Response.json(body,{status,headers:{'Cache-Control':'private, no-store','X-Content-Type-Options':'nosniff','X-Robots-Tag':'noindex, nofollow',...extra}});
}
// Distributed, fail-closed login budget; deterministic atomic lock slots prevent
// concurrent requests from bypassing the count. No email, password or IP is stored.
export async function reserveLoginAttempt(request,env=process.env,storage={list,put},now=Date.now()){
 const window=Math.floor(now/(10*60*1000)), token=env.BLOB_READ_WRITE_TOKEN;
 const identity=request.headers.get('x-vercel-forwarded-for')||'unknown';
 const envName=env.VERCEL_ENV==='production'?'production':'preview';
 const root='conference-admin-attempts/'+envName+'/'+window+'/';
 const reserve=async(prefix,max)=>{
  const existing=await storage.list({prefix,limit:max,token});
  const used=new Set(existing.blobs.map(b=>b.pathname));
  for(let i=0;i<max;i++){
   const pathname=prefix+i+'.txt';if(used.has(pathname))continue;
   try{await storage.put(pathname,'1',{access:'private',token,allowOverwrite:false,addRandomSuffix:false,ttlDays:1});return true;}
   catch(e){if(!/already exists|overwrite|precondition/i.test(String(e?.message)))throw e;}
  }
  return false;
 };
 if(!await reserve(root+'ip-'+hmac(identity,env.CONFERENCE_ADMIN_SESSION_SECRET)+'/',5))return false;
 return reserve(root+'global/',20);
}
