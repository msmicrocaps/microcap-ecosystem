export const conferenceEvents = [
  { id: 'january-2027', title: 'January One-on-One Virtual Event', date: 'January 2027', format: 'Virtual', status: 'planned', href: '/conferences/january-2027/', cta: 'Choose Companies', summary: "Interested in meeting microcap management teams? Tell us which companies you'd like to hear from at our upcoming January virtual one-on-one event. Choose from our company list or suggest your own." },
  { id: 'february-2027', title: 'Prime Microcaps Conference', date: 'February 25–26, 2027', format: 'In person', location: 'Florida', status: 'planned', href: '/conferences/february-2027/', cta: "I’m interested", summary: 'Two days of presentations, fireside chats and one-on-one meetings with management. Venue and lineup to be announced.' },
  { id: 'december-2026', title: 'December 2026 Virtual Conference', date: 'December 15–16, 2026', format: 'Virtual', status: 'follow-up', href: '/conferences/december-2026/', followUpUrl: '/conferences/post-conference-one-on-ones/', requestUrl: '/conferences/post-conference-one-on-ones/request/', replayUrl: 'https://mscliffnotes.substack.com/p/december-2026-virtual-conference', researchUrl: '/conferences/december-2026/research/', cta: 'Request a One-on-One', summary: 'Eight microcap companies joined us over two days of presentations, fireside chats and investor insights.' }
];
export const upcomingEvents = conferenceEvents.filter(e => e.status === 'planned');
export const followUpEvents = conferenceEvents.filter(e => e.status === 'follow-up');
export const pastEvents = conferenceEvents.filter(e => e.status === 'past');
export const conferenceNav = [
  { title: 'Upcoming Conferences', href: '/conferences/' },
  { title: 'Post-Conference One-on-Ones', href: '/conferences/post-conference-one-on-ones/' },
  { title: 'Past Conferences', href: '/conferences/archive/' },
  { title: 'Alumni System', href: '/products/' }
];
export const sourceTags = ['email-registrants','email-paid','email-free','discord','x','morning','weekly','infoarb','cliffnotes'];
