// Shared source of truth for public-facing ecosystem product descriptions.
// Five descriptions below are reproduced verbatim from the approved reference image.
export const products = [
  {
    id:'active-portfolio',
    annualPrice:2499,
    logo:'/assets/product-logos/geoinvesting.webp',
    badge:'MS Active Portfolio - Paid',
    badgeTone:'paid',
    name:'MS Active Portfolio',
    eyebrow:'01 / THE WEIGHTED PORTFOLIO',
    category:'Portfolios',
    description:'A position-weighted model portfolio of 10–20 stocks, backed by research from the MS Microcaps Quality Index and GeoInvesting, with portfolio updates and a focus on fundamental investment strategies.',
    cta:'Go to MS Active Portfolio',
    path:'/portfolios/',
    externalUrl:'https://activeportfolio.substack.com/'
  },
  {
    id:'cliff-notes',
    annualPrice:299,
    logo:'/assets/product-logos/cliff-notes.webp',
    badge:'Cliff Notes - Paid',
    badgeTone:'paid',
    name:'Cliff Notes',
    eyebrow:'02 / DISCOVER & FOLLOW',
    category:'Research',
    description:'Follow our quality-focused microcap indexes, discover new research ideas, and stay current with company developments through concise Cliff Notes research pieces and ongoing coverage.',
    cta:'Go to Cliff Notes',
    path:'/research/',
    externalUrl:'https://mscliffnotes.substack.com/'
  },
  {
    id:'geoinvesting',
    annualPrice:397,
    logo:'/assets/product-logos/geoinvesting-globe.svg',
    badge:'GeoInvesting - Paid',
    badgeTone:'paid',
    name:'GeoInvesting',
    eyebrow:'03 / IN-DEPTH RESEARCH',
    category:'Research',
    description:'Selected microcap ideas and turnarounds, detailed research, Morning Emails, Weekly Wrap-Ups, the Monthly Open Forum, and investor discussions.',
    cta:'Go to GeoInvesting',
    path:'/research/',
    externalUrl:'https://geoinvesting.com/'
  },
  {
    id:'infoarb',
    annualPrice:380,
    logo:'/assets/product-logos/praap.svg',
    badge:'InfoArb Monitor - Paid · Free for a Limited Time',
    badgeTone:'paid',
    name:'InfoArb Monitor',
    eyebrow:'04 / RESEARCH TOOLS',
    category:'Technology',
    description:'Conduct your investment research in one place with press releases, earnings calls, transcripts, SEC filings, Information Arbitrage Delta Sheets, company profiles, and financial tables. Create watchlists and filters, and set alerts.',
    cta:'Go to InfoArb Monitor',
    path:'/technology/',
    externalUrl:'https://monitor.infoarb.io/'
  },
  {
    id:'skull-sessions',
    annualPrice:120,
    logo:'/assets/product-logos/skull-sessions.svg',
    badge:'Skull Sessions - Free and Paid',
    badgeTone:'available',
    name:'Skull Sessions',
    eyebrow:'05 / GO INSIDE THE CONVERSATION',
    category:'Conference Circuit',
    description:'Conversations with company management, investor insights and stock pitches, Q&A sessions exploring investor journeys and stock-picking processes, and expert insights into industries and investment opportunities.',
    cta:'Go to Skull Sessions',
    path:'/conferences/',
    externalUrl:'https://skullsessions.video/'
  },
  {
    id:'ihound',
    annualPrice:0,
    logo:'/assets/product-logos/ihound.webp',
    badge:'Investor Hound - Currently Free',
    badgeTone:'free',
    name:'iHound',
    eyebrow:'06 / DISCOVER COMPANIES NEAR YOU',
    category:'Technology',
    // Product positioning from prior iHound planning discussions; not from the image.
    description:'Discover public companies wherever you go with location-based search, nearby company profiles, and opportunities to research or plan company visits.',
    cta:'Go to iHound',
    path:'/technology/',
    externalUrl:'https://investorhound.com/'
  }
];
