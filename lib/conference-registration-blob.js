import { randomUUID } from 'node:crypto';
import { put, get } from '@vercel/blob';
import { decemberCampaignId } from './december-one-on-one-companies.js';

const eventIds = new Set([decemberCampaignId, 'other-company-suggestions', 'january-2027', 'february-2027']);
export class RegistrationConfigurationError extends Error {}

// Each validated submission gets a new, private record with no personal data in its path.
// The existing private Blob store already serves the research PDFs; registrations are
// isolated under their own prefix and are never exposed through any public read route.
export function validRequestId(value,now=Date.now()){
 if(typeof value!=='string'||!/^\d{4}-\d{2}-\d{2}\/[a-f0-9]{8}-[a-f0-9]{4}-4[a-f0-9]{3}-[89ab][a-f0-9]{3}-[a-f0-9]{12}$/i.test(value))return false;
 const date=value.slice(0,10),time=Date.parse(date+'T00:00:00Z');
 return Number.isFinite(time)&&new Date(time).toISOString().slice(0,10)===date&&time<=now+86400000&&time>=now-7*86400000;
}
export async function appendRegistration(selection, env = process.env, storage = { put, get }, requestId) {
  const token = env.BLOB_READ_WRITE_TOKEN;
  const host = (env.RESEARCH_BLOB_HOST || '').trim().toLowerCase();
  if (!eventIds.has(selection.event_id) || !token || !/^[a-z0-9-]+\.private\.blob\.vercel-storage\.com$/.test(host)) {
    throw new RegistrationConfigurationError('Private registration storage is not configured.');
  }
  if(requestId!==undefined&&!validRequestId(requestId))throw new Error('Invalid request ID');
  const submission_id = requestId?requestId.slice(11):randomUUID();
  const submitted_at = new Date().toISOString();
  const environment = env.VERCEL_ENV === 'production' ? 'production' : 'preview';
  const pathname = ['conference-registrations',environment,selection.event_id,requestId?requestId.slice(0,10):submitted_at.slice(0,10),submission_id+'.json'].join('/');
  const record = { ...selection, schema_version: 1, submission_id, submitted_at, environment };
  const body = JSON.stringify(record);
  let saved;try{saved = await storage.put(pathname, body, {
    access: 'private', token, contentType: 'application/json',
    addRandomSuffix: false, allowOverwrite: false
  });}catch(error){
    if(!requestId)throw error;
    // A client retry or concurrent double-click may have already written this exact request.
    const existing=await storage.get(pathname,{access:'private',token,useCache:false});
    if(existing?.statusCode!==200||existing.blob.pathname!==pathname||!existing.stream)throw error;
    const prior=JSON.parse(await new Response(existing.stream).text());
    if(prior.submission_id!==submission_id||prior.environment!==environment||Object.keys(selection).some(k=>JSON.stringify(prior[k])!==JSON.stringify(selection[k])))throw error;
    return {submission_id};
  }
  const url = new URL(saved.url);
  if (saved.pathname !== pathname || url.protocol !== 'https:' || url.hostname !== host || url.pathname !== '/' + pathname) {
    throw new Error('Registration saved to unexpected storage destination.');
  }
  // Verify the exact bytes persisted before displaying success to the visitor.
  const checked = await storage.get(pathname, { access: 'private', token, useCache: false });
  if (checked?.statusCode !== 200 || checked.blob.pathname !== pathname || !checked.stream ||
      await new Response(checked.stream).text() !== body) {
    throw new Error('Registration write was not confirmed.');
  }
  return { submission_id };
}
