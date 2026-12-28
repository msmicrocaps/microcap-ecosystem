import { notFound } from 'next/navigation';
import { decemberReplayData, decemberReplayListUrl } from '@/lib/december-replays.js';
import { pageMetadata } from '@/lib/metadata.js';

export const dynamic = 'force-dynamic';

export async function generateMetadata({ params }) {
  const { sessionId } = await params;
  const session = decemberReplayData().sessions.find(s => s.id === sessionId);
  if (!session) return {};
  return pageMetadata({
    title: session.title + ' — December 2026 Replay',
    description: 'Replay access for this December Virtual Microcap Conference session.',
    pathname: '/conferences/december-2026/replays/' + session.id + '/'
  });
}

export default async function DecemberSessionReplay({ params }) {
  const { sessionId } = await params;
  const session = decemberReplayData().sessions.find(s => s.id === sessionId);
  if (!session) notFound();
  return (
    <div className="shell">
      <header className="pagehead">
        <a className="link-arrow" href={'/conferences/december-2026/#' + session.id}>← Back to Conference Sessions</a>
        <p className="eyebrow line">December {session.day === 1 ? '15' : '16'}, 2026 · {session.type}</p>
        <h1>{session.title}{session.ticker ? ' (' + session.ticker + (session.otc ? ' / ' + session.otc : '') + ')' : ''}</h1>
        {session.topic && <p className="lead">{session.topic}</p>}
      </header>
      <section className="section-tight">
        {session.published
          ? <div className="replay-card december-replay-player"><iframe title={session.title + ' replay'} src={'https://player.vimeo.com/video/' + session.vimeoId} allow="fullscreen; picture-in-picture" allowFullScreen /></div>
          : <div className="notice"><strong>Individual public replay not available yet.</strong><p>Complete post-conference takeaways and video replays available with Microcap Investing Cliff Notes subscription.</p></div>}
        <div className="december-general-actions">
          <a className="btn btn-primary" href={decemberReplayListUrl}>Watch All Replays →</a>
        </div>
      </section>
    </div>
  );
}
