// Cached legacy form submissions use the same January handler; no new December records.
import {POST as januaryPost,validateSelections} from '../company-selections/route.js';
export const runtime='nodejs';
export function validateOneOnOneRequest(input){
 return validateSelections({...input,suggestions:input?.suggestions??[]});
}
export async function POST(request){
 let input;try{const text=await request.text();if(text.length>32000)throw Error();input=JSON.parse(text);}catch{return Response.json({message:'Invalid submission.'},{status:400});}
 return januaryPost(new Request(request.url,{method:'POST',headers:request.headers,body:JSON.stringify({...input,suggestions:input?.suggestions??[]})}));
}
