export const conferenceEvents = [
  { id: 'january-2027', title: 'January Virtual Microcap Event', date: 'January 2027', format: 'Virtual', status: 'planned', href: '/conferences/january-2027/', cta: 'Get updates', summary: 'Details, participating companies and registration information coming soon.' },
  { id: 'february-2027', title: 'Prime Microcaps Conference', date: 'February 25–26, 2027', format: 'In person', location: 'Florida', status: 'planned', href: '/conferences/february-2027/', cta: "I’m interested", summary: 'Two days of presentations, fireside chats and one-on-one meetings with management. Venue and lineup to be announced.' },
  { id: 'december-2026', title: 'December 15–16, 2026 Virtual Microcap Conference', date: 'December 15–16, 2026', format: 'Virtual', status: 'past', href: '/conferences/december-2026/', cta: 'Replay access', summary: 'Eight microcap companies joined us over two days of presentations, fireside chats and investor insights.' }
];
export const upcomingEvents = conferenceEvents.filter(e => e.status === 'planned');
export const pastEvents = conferenceEvents.filter(e => e.status === 'past');
export const conferenceNav = [
  { title: 'Conferences', href: '/conferences/' },
  { title: 'Virtual', href: '/conferences/virtual/' },
  { title: 'In Person', href: '/conferences/in-person/' },
  { title: 'Past Conferences', href: '/conferences/archive/' },
  { title: 'Our Ecosystem', href: '/products/' }
];
export const sourceTags = ['email-registrants','email-paid','email-free','discord','x','morning','weekly','infoarb','cliffnotes'];
