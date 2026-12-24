import { randomUUID } from 'node:crypto';

// Fixed routing: never accept a spreadsheet ID or destination from a visitor.
export const registrationSpreadsheets = Object.freeze({
  'january-2027': '117MPf28aeal2wHiPgzIaW-ODpZXWAug4ozVve9kl3BQ',
  'february-2027': '1ARwTTu0YuP-zRX290ohUEDcwmFAgKvGPb5kbkyy1ZJ8'
});

export class RegistrationConfigurationError extends Error {}

export async function appendRegistration(selection, env = process.env, request = fetch) {
  const spreadsheetId = registrationSpreadsheets[selection.event_id];
  const secret = env.EVENT_INTEREST_SHEET_SECRET;
  let url;
  try { url = new URL(env.EVENT_INTEREST_SHEET_WEBHOOK); } catch {}
  if (!spreadsheetId || !secret || secret.length < 32 || !url || url.origin !== 'https://script.google.com' || !/^\/macros\/s\/[A-Za-z0-9_-]+\/exec$/.test(url.pathname) || url.search || url.hash) {
    throw new RegistrationConfigurationError('Registration sheet integration is not configured.');
  }
  const submission_id = randomUUID();
  const data = {
    ...selection, submission_id, submitted_at: new Date().toISOString(),
    environment: env.VERCEL_ENV === 'production' ? 'production' : 'preview'
  };
  const res = await request(url.toString(), {
    method: 'POST', headers: {'Content-Type': 'application/json'},
    body: JSON.stringify({...data, secret}), signal: AbortSignal.timeout(20000), cache: 'no-store'
  });
  const result = await res.json();
  if (!res.ok || result.ok !== true || result.spreadsheetId !== spreadsheetId || result.event_id !== selection.event_id || result.submission_id !== submission_id || !Number.isInteger(result.row) || result.row < 2) {
    throw new Error('Registration sheet append was not confirmed.');
  }
  return {submission_id, row: result.row};
}
