import {campaignSource} from '../../../lib/january-campaign.js';
export async function POST(request){
 try{
  if(request.headers.get('origin')!==new URL(request.url).origin)return new Response(null,{status:403});
  const raw=await request.text();if(raw.length>1000)return new Response(null,{status:400});
  const data=JSON.parse(raw);if(!['visit','choose_companies'].includes(data.event))return new Response(null,{status:400});
  console.info(JSON.stringify({campaign:'january-2027',event:data.event,...campaignSource(data)}));
  return new Response(null,{status:204});
 }catch{return new Response(null,{status:400});}
}
