import UpcomingEvents from '@/components/UpcomingEvents.jsx';
import { pageMetadata } from '@/lib/metadata.js';
export const metadata = pageMetadata({title:'Upcoming Conferences',description:'Explore upcoming events and replay access for the completed December conference.',pathname:'/conferences/quick-registration/'});
export default function QuickRegistrationPage() {
  return <div className="shell"><header className="pagehead"><h1>Choose a conference</h1><p className="lead">Explore upcoming conferences. January one-on-one requests are open to all investors.</p></header><UpcomingEvents/><p><a className="link-arrow" href="/conferences/january-2027/#request-companies">Choose Companies for January →</a></p></div>;
}
