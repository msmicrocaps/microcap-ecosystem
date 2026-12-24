import test from 'node:test';
import assert from 'node:assert/strict';
import { decemberReplayData, decemberSessionReplayHref, decemberSessionResearchHref, decemberSessionId } from '../lib/december-replays.js';
import { event } from '../src/data/site.js';

test('December cards link to distinct session replays and correct company research', () => {
  const {sessions} = decemberReplayData(0,{});
  const available = new Set(['SYRA','INXSF','POWW','CNO.V','ASYS','ELWT','BOF']);
  const replayPaths = sessions.map(s=>decemberSessionReplayHref(s.id));
  assert.equal(new Set(replayPaths).size,12);
  assert.equal(decemberSessionResearchHref(sessions.find(s=>s.ticker==='INX.V'),available),'/api/research-pdf?symbol=INXSF');
  assert.equal(decemberSessionResearchHref(sessions.find(s=>s.ticker==='CNO.V'),available),'/api/research-pdf?symbol=CNO.V');
  assert.equal(decemberSessionResearchHref(sessions.find(s=>s.ticker==='TGEN'),available),'/conferences/december-2026/research/#research-tgen');
  assert.equal(decemberSessionResearchHref(sessions[0],available),null);
  const rowIds = new Set(event.participants.map(p=>decemberSessionId(p.day,p)));
  for (const session of sessions.filter(s=>s.type!=='Intro')) assert.ok(rowIds.has(session.id),session.id);
});
