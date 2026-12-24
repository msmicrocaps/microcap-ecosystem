import UpcomingEvents from '@/components/UpcomingEvents.jsx';
import { pageMetadata } from '@/lib/metadata.js';
export const metadata = pageMetadata({title:'Upcoming Conferences',description:'Explore upcoming events and replay access for the completed December conference.',pathname:'/conferences/quick-registration/'});
export default function QuickRegistrationPage() {
  return <div className="shell"><header className="pagehead"><h1>Choose a conference</h1><p className="lead">The December conference has ended, and follow-up meeting requests are open to everyone. Explore upcoming events below.</p></header><UpcomingEvents/><p><a className="link-arrow" href="/conferences/december-2026/#request-one-on-one">Request a December One-on-One →</a></p></div>;
}
