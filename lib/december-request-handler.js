import {appendRegistration,RegistrationConfigurationError,validRequestId} from './conference-registration-blob.js';
const reply=(status,body)=>Response.json(body,{status,headers:{'Cache-Control':'no-store'}});
export async function handleDecemberRequest(request,validate,{requireRequestId=false,append=appendRegistration}={}){
 if(!(request.headers.get('content-type')||'').includes('application/json'))return reply(415,{message:'Invalid submission format.'});
 const origin=request.headers.get('origin');if(origin&&origin!==new URL(request.url).origin)return reply(403,{message:'Invalid request origin.'});
 let input;try{if(Number(request.headers.get('content-length')||0)>16000)throw Error();const raw=await request.text();if(raw.length>16000)throw Error();input=JSON.parse(raw);}catch{return reply(400,{message:'Invalid submission.'});}
 const selection=validate(input);
 if(!selection||((requireRequestId||input.request_id!==undefined)&&!validRequestId(input.request_id)))return reply(400,{message:requireRequestId?'Please enter your first name, a valid email and at least one company.':'Please enter a valid email and at least one company.'});
 const records=Array.isArray(selection)?selection:[selection];
 // Both lists share the same idempotency key. If a write fails, retrying the
 // original form completes the missing record without duplicating the first.
 try{for(const record of records)await append(record,process.env,undefined,input.request_id);
 for(const record of records)console.info(JSON.stringify({event_id:record.event_id,event:'submit_success',src:record.src}));return reply(200,{ok:true});}
 catch(e){return reply(e instanceof RegistrationConfigurationError?503:502,{message:'Could not save your request. Your entries are preserved; please try again shortly.'});}
}
