import { randomUUID } from 'node:crypto';
import { put, get } from '@vercel/blob';
import { decemberCampaignId } from './december-one-on-one-companies.js';

const eventIds = new Set([decemberCampaignId, 'january-2027', 'february-2027']);
export class RegistrationConfigurationError extends Error {}

// Each validated submission gets a new, private record with no personal data in its path.
// The existing private Blob store already serves the research PDFs; registrations are
// isolated under their own prefix and are never exposed through any public read route.
export async function appendRegistration(selection, env = process.env, storage = { put, get }) {
  const token = env.BLOB_READ_WRITE_TOKEN;
  const host = (env.RESEARCH_BLOB_HOST || '').trim().toLowerCase();
  if (!eventIds.has(selection.event_id) || !token || !/^[a-z0-9-]+\.private\.blob\.vercel-storage\.com$/.test(host)) {
    throw new RegistrationConfigurationError('Private registration storage is not configured.');
  }
  const submission_id = randomUUID();
  const submitted_at = new Date().toISOString();
  const environment = env.VERCEL_ENV === 'production' ? 'production' : 'preview';
  const pathname = ['conference-registrations',environment,selection.event_id,submitted_at.slice(0,10),submission_id+'.json'].join('/');
  const record = { ...selection, schema_version: 1, submission_id, submitted_at, environment };
  const body = JSON.stringify(record);
  const saved = await storage.put(pathname, body, {
    access: 'private', token, contentType: 'application/json',
    addRandomSuffix: false, allowOverwrite: false
  });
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
