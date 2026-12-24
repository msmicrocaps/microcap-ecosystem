export async function POST() {
  return Response.json({ error: 'event_closed', message: 'The December 2026 conference has ended. Existing research access is unchanged.', upcoming_url: '/conferences/#upcoming' }, { status: 410, headers: { 'Cache-Control': 'no-store' } });
}
