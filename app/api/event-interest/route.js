import { sourceTags, upcomingEvents } from '../../../src/data/events.js';
const roles=['Investor','Company interested in presenting','Other'];
const likelihoods=['I plan to come','Probably','Interested, not sure yet'];
const respond=(status,body)=>Response.json(body,{status,headers:{'Cache-Control':'no-store'}});
export async function POST(request){
  if(!(request.headers.get('content-type')||'').includes('application/json'))return respond(415,{message:'Invalid submission format.'});
  const origin=request.headers.get('origin');
  if(origin&&origin!==new URL(request.url).origin)return respond(403,{message:'Invalid request origin.'});
  let input;try{const raw=await request.text();if(raw.length>4096)throw Error();input=JSON.parse(raw);}catch{return respond(400,{message:'Invalid submission.'});}
  if(!input||typeof input!=='object'||Array.isArray(input))return respond(400,{message:'Invalid submission.'});
  if(input.bot_field)return respond(400,{message:'Invalid submission.'});
  const str=(k)=>typeof input[k]==='string'?input[k].trim():'';
  const event_id=str('event_id'), first_name=str('first_name'), last_name=str('last_name'),email=str('email').toLowerCase(),role=str('role'),phone=str('phone'),likelihood=str('likelihood'),src=str('src');
  const florida=event_id==='february-2027';
  if(!upcomingEvents.some(e=>e.id===event_id)||!first_name||!last_name||first_name.length>100||last_name.length>100||email.length>180||!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)||!roles.includes(role)||phone.length>50||(florida&&!likelihoods.includes(likelihood)))return respond(400,{message:'Please check the required fields.'});
  const endpoint=process.env.EVENT_INTEREST_SHEET_WEBHOOK,secret=process.env.EVENT_INTEREST_SHEET_SECRET;
  if(!endpoint||!secret)return respond(503,{message:'The interest list is not accepting submissions yet. Please check back shortly.'});
  try{
    const url=new URL(endpoint);if(url.protocol!=='https:')throw Error();
    const res=await fetch(url,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({secret,event_id,first_name,last_name,email,role,phone:florida?phone:'',likelihood:florida?likelihood:'',src:sourceTags.includes(src)?src:'direct'}),signal:AbortSignal.timeout(15000),cache:'no-store'});
    const result=await res.json();if(!res.ok||result.ok!==true)throw Error();
    return respond(200,{ok:true});
  }catch{return respond(502,{message:'We could not save your interest right now. Please try again shortly.'});}
}
