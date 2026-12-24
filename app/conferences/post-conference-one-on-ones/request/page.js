import { pageMetadata } from '@/lib/metadata.js';
import DecemberOneOnOneForm from '@/components/DecemberOneOnOneForm.jsx';
export const metadata = pageMetadata({title:'Request a December Conference One-on-One',description:'Choose the management teams you would like to meet and submit your email for meeting coordination.',pathname:'/conferences/post-conference-one-on-ones/request/'});
export default function RequestPage(){
 return <div className="shell"><header className="pagehead follow-up-pagehead">
   <p className="eyebrow line">December 2026 Conference · Post-Conference One-on-Ones</p>
   <h1>Which Management Teams Would You Like to Meet?</h1>
   <p className="lead">Select one or more companies you'd be interested in meeting. We'll contact you by email as we organize the sessions.</p>
 </header><DecemberOneOnOneForm/></div>;
}
