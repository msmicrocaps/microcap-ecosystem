import {validateCombinedRequest} from '../../../lib/combined-december-request.js';
import {handleDecemberRequest} from '../../../lib/december-request-handler.js';
export const runtime='nodejs';
export async function POST(request){return handleDecemberRequest(request,validateCombinedRequest,{requireRequestId:true});}
