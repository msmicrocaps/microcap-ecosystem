import UpcomingEvents from '@/components/UpcomingEvents.jsx';
import { pageMetadata } from '@/lib/metadata.js';
export const metadata = pageMetadata({title:'In person Conferences',description:'Explore our upcoming In person microcap events.',pathname:'/conferences/in-person/'});
export default function FormatPage() { return <div className="shell"><header className="pagehead"><h1>In person Conferences</h1><p className="lead">Explore planned microcap conferences and get event-specific updates.</p></header><UpcomingEvents format="In person"/><p><a className="link-arrow" href="/conferences/archive/">Browse past sessions →</a></p></div>; }
