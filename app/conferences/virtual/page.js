import UpcomingEvents from '@/components/UpcomingEvents.jsx';
import { pageMetadata } from '@/lib/metadata.js';
export const metadata = pageMetadata({title:'Virtual Conferences',description:'Explore our upcoming Virtual microcap events.',pathname:'/conferences/virtual/'});
export default function FormatPage() { return <div className="shell"><header className="pagehead"><h1>Virtual Conferences</h1><p className="lead">Explore planned microcap conferences and get event-specific updates.</p></header><UpcomingEvents format="Virtual"/><p><a className="link-arrow" href="/conferences/archive/">Browse past sessions →</a></p></div>; }
