'use client';

import {useRef,useState} from 'react';
import DecemberOneOnOneForm from './DecemberOneOnOneForm.jsx';
import CompanySelectionForm from './CompanySelectionForm.jsx';

const tabs = [
  {id:'december', label:'December 2026 Post-Conference'},
  {id:'january', label:'January One-on-One Conference'}
];

export default function OneOnOneRequestTabs({roster, initialTab='december'}){
  const [active,setActive] = useState(initialTab);
  const tabRefs = useRef([]);
  function handleTabKey(event,index){
    let next;
    if(event.key==='ArrowRight') next=(index+1)%tabs.length;
    else if(event.key==='ArrowLeft') next=(index+tabs.length-1)%tabs.length;
    else if(event.key==='Home') next=0;
    else if(event.key==='End') next=tabs.length-1;
    else return;
    event.preventDefault();
    setActive(tabs[next].id);
    tabRefs.current[next]?.focus();
  }
  return <div className="shell request-tabs-layout">
    <div className="request-tablist" role="tablist" aria-label="Choose a one-on-one event">
      {tabs.map((tab,index)=><button key={tab.id}
        ref={node=>{tabRefs.current[index]=node;}}
        id={`one-on-one-tab-${tab.id}`}
        type="button" role="tab"
        aria-selected={active===tab.id}
        aria-controls={`one-on-one-panel-${tab.id}`}
        tabIndex={active===tab.id?0:-1}
        onClick={()=>setActive(tab.id)}
        onKeyDown={event=>handleTabKey(event,index)}
      >{tab.label}</button>)}
    </div>
    <section className="request-tab-panel" id="one-on-one-panel-december" role="tabpanel" aria-labelledby="one-on-one-tab-december" hidden={active!=='december'}>
      <header className="pagehead follow-up-pagehead">
        <p className="eyebrow line">December 2026 Conference · Post-Conference One-on-Ones</p>
        <h1>Which Management Teams Would You Like to Meet?</h1>
        <p className="lead">Select one or more companies you'd be interested in meeting. We'll contact you by email as we organize the sessions.</p>
      </header>
      <DecemberOneOnOneForm/>
    </section>
    <section className="request-tab-panel" id="one-on-one-panel-january" role="tabpanel" aria-labelledby="one-on-one-tab-january" hidden={active!=='january'}>
      <header className="pagehead follow-up-pagehead">
        <p className="eyebrow line">January One-on-One Virtual Event</p>
        <h1>Which companies would you like to meet?</h1>
        <p className="lead">Select the companies you're interested in, or suggest another microcap you'd like us to invite. We'll use your input as we plan the event.</p>
      </header>
      <CompanySelectionForm companies={roster.companies} complete={roster.complete}/>
    </section>
  </div>;
}
