import CompanySelectionForm from '@/components/CompanySelectionForm.jsx';
import { pageMetadata } from '@/lib/metadata.js';
import {getJanuaryRoster} from '@/lib/january-company-roster.js';
export const metadata=pageMetadata({title:'January 2027 One-on-One Conference',description:'Choose microcap management teams you want to meet and help plan January virtual one-on-one sessions.',pathname:'/conferences/january-2027/'});
export const dynamic='force-dynamic';
export default function JanuaryPage(){
 const roster=getJanuaryRoster();
 return <div className="shell"><header className="pagehead"><p className="eyebrow line">January 2027 · Virtual</p><h1>Choose the Management Teams You Want to Meet</h1><p className="lead">We're planning our next virtual one-on-one conference and inviting investors to help choose the participating companies.</p><p className="lead">Select management teams from our December Virtual Microcap Conference, or suggest other companies you'd like us to invite.</p><p className="lead">We'll use your requests to help organize the January sessions and contact you as meeting opportunities are confirmed.</p><p><strong>Anyone can submit a request, even if they didn't attend the December conference or subscribe to our products.</strong></p><a className="btn btn-primary" href="#request-companies">Choose Companies →</a></header><CompanySelectionForm companies={roster.companies} complete={roster.complete}/></div>;
}
