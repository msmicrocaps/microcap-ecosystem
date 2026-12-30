import UpcomingEvents from '@/components/UpcomingEvents.jsx';
import { pageMetadata } from '@/lib/metadata.js';
export const metadata = pageMetadata({title:'Upcoming Conferences',description:'Explore upcoming events and replay access for the completed December conference.',pathname:'/conferences/quick-registration/'});
export default function QuickRegistrationPage() {
  return <div className="shell"><header className="pagehead"><h1>Choose a conference</h1><p className="lead">Explore upcoming conferences and request post-conference one-on-one conversations.</p></header><UpcomingEvents/><p><a className="link-arrow" href="/conferences/december-2026/#request-one-on-one">Request a One-on-One →</a></p></div>;
}
