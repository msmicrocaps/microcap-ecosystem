export const brand = { name: 'MS Microcaps', strap: 'An ecosystem for microcap investors' };
// November 24 organizer updates: participation formats revised; specific session times pending confirmation.
export const conferenceSchedule = [
 {day:1,date:'2026-12-15',label:'Tuesday, December 15, 2026',sessions:[
  {time:'10:30–10:45 AM',title:'Opening Comments',type:'Intro',detail:'Maj Soueidan · Founder, GeoInvesting and MS Microcaps'},
  {time:'Time to be confirmed',title:'James Sbrolla',type:'Expert Insights',detail:'Environmental Business Consultants (EBC) · Cleantech in MicroCaps · Companies discussed: BioRem Technologies (BRM.V), CHAR Technologies (YES.V), THS Maple (YAY.V)'},
  {time:'Time to be confirmed',title:'POWW',ticker:'POWW',type:'Company Presentation'},
  {time:'Time to be confirmed',title:'INX.V',ticker:'INX.V',displayTicker:'INXSF',type:'Company Presentation'},
  {time:'Time to be confirmed',title:'SYRA',ticker:'SYRA',type:'Company Presentation'},
  {time:'Time to be confirmed',title:'CNO.V',ticker:'CNO.V',displayTicker:'CANOF',type:'Fireside Chat'}
 ]},
 {day:2,date:'2026-12-16',label:'Wednesday, December 16, 2026',sessions:[
  {time:'10:30–10:45 AM',title:'Opening Comments',type:'Intro',detail:'Maj Soueidan · Founder, GeoInvesting and MS Microcaps'},
  {time:'Time to be confirmed',title:'Diego La Torre',type:'Investor Pitch',detail:'Company TBD'},
  {time:'Time to be confirmed',title:'Surprise Company',type:'To be announced',detail:'Infrastructure',placeholder:true},
  {time:'Time to be confirmed',title:'ASYS',ticker:'ASYS',type:'Company Presentation'},
  {time:'Time to be confirmed',title:'ELWT',ticker:'ELWT',type:'Fireside Chat'},
  {time:'Time to be confirmed',title:'BOF',ticker:'BOF',type:'Company Presentation'}
 ]}
];
export const event = {
 id:'december-2026',title:'Virtual Microcap Conference',
 fullTitle:'December 15–16, 2026 Virtual Microcap Conference',
 dateLabel:'December 15–16, 2026',dateISO:'2026-12-15',endDateISO:'2026-12-16',
 format:'Virtual · Free registration · Two-day recurring webinar',
 registrationUrl:process.env.NEXT_PUBLIC_CONFERENCE_REGISTRATION_URL || process.env.PUBLIC_CONFERENCE_REGISTRATION_URL || '',
 scheduleStatus:'Session times coming soon · All times Eastern',
 participants:[
  {name:'James Sbrolla',day:1,type:'Expert Insights',status:'Confirmed',topic:'Cleantech in MicroCaps',organization:'Environmental Business Consultants (EBC)',pitches:[{name:'BioRem Technologies',ticker:'BRM.V',exchange:'TSXV'},{name:'CHAR Technologies',ticker:'YES.V',exchange:'TSXV'},{name:'THS Maple',ticker:'YAY.V',exchange:'TSXV'}]},
  {ticker:'POWW',day:1,type:'Company Presentation',status:'Confirmed'},
  {ticker:'INX.V',displayTicker:'INXSF',day:1,type:'Company Presentation',status:'Confirmed'},
  {ticker:'SYRA',day:1,type:'Company Presentation',status:'Confirmed'},
  {ticker:'CNO.V',displayTicker:'CANOF',day:1,type:'Fireside Chat',status:'Confirmed'},
  {day:2,type:'Investor Pitch',status:'Confirmed',presenter:'Diego La Torre',companyName:'TBD'},
  {day:2,type:'To be announced',status:'Pending',placeholder:true,industry:'Infrastructure'},
  {ticker:'ASYS',day:2,type:'Company Presentation',status:'Confirmed'},
  {ticker:'ELWT',day:2,type:'Fireside Chat',status:'Confirmed'},
  {ticker:'BOF',day:2,type:'Company Presentation',status:'Confirmed'}
 ]
};
export const offerings = [
  { title: 'Research', path: '/research/', icon: 'layers', detail: 'Microcap Investing Cliff Notes and GeoInvesting.', category:'Ideas, analysis & context' },
  { title: 'Portfolios', path: '/portfolios/', icon: 'bars', detail: 'MS Active Portfolio and all our research assets.', category:'Follow the thinking' },
  { title: 'Conference Circuit', path: '/conferences/', icon: 'video', detail: 'Virtual conference platform. Free registration is available.', category:'Hear the people behind the story' },
  { title: 'Investor Tools', path: '/technology/', icon: 'screen', detail: 'InfoArb Monitor and iHound.', category:'Tools for the curious investor' }
];
export const exampleArchive = [
  { slug:'starting-five-october-2026', title:'Starting Five Virtual Conference', date:'2026-10-27', description:'Company conversations and an investor stock pitch.', count:'Session links pending verification' },
  { slug:'summer-2026', title:'MS Microcaps Summer Virtual Conference', date:'2026-08-04', description:'Company presentations and investor perspectives.', count:'Session links pending verification' },
  { slug:'starting-five-defense-2025', title:'Starting Five Defense Virtual Conference', date:'2025-10-01', dateDisplay:'October 2025', description:'Management presentations and investor conversations.', count:'Session links pending verification' },
  { slug:'ms-2025', title:'MS Microcaps Virtual Conference', date:'2025-03-03', dateDisplay:'March 2025', description:'Company and expert sessions from the 2025 event.', count:'Session links pending verification' },
  { slug:'starting-five-november-2024', title:'Starting Five Virtual Conference #2', date:'2024-11-13', description:'Investor stock presentations.', count:'Session links pending verification' },
  { slug:'starting-five-june-2024', title:'Inaugural Starting Five Virtual Conference', date:'2024-06-12', description:'The first Starting Five conference.', count:'Session links pending verification' }
];
