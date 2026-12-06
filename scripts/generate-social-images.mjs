/**
 * Generate standard PNG social-sharing images from brand-specific SVG layouts.
 * The images are produced at build time because Slack/LinkedIn do not reliably
 * use SVG files in og:image metadata. Each image is 1200 × 630.
 */
import fs from 'node:fs/promises';
import path from 'node:path';
import sharp from 'sharp';

const outDir = path.resolve('public/social');
await fs.mkdir(outDir, {recursive:true});

const designs=[
 {file:'default',eyebrow:'THE MICROCAP INVESTING ECOSYSTEM',lines:['MS Microcaps','+ GeoInvesting'],sub:'Research · Investor conversations · Tools',accent:'#EAC172',motif:'orbit'},
 {file:'home',eyebrow:'ONE PLACE TO EXPLORE',lines:['Our Microcap','Investing Ecosystem'],sub:'Research · Conferences · Investor tools',accent:'#EBC47A',motif:'orbit'},
 {file:'products',eyebrow:'OUR ECOSYSTEM',lines:['Research. Conferences.','Investor Tools.'],sub:'Discover what each offering does',accent:'#68C6B1',motif:'cards'},
 {file:'story',eyebrow:'OUR STORY',lines:['How It All','Came Together'],sub:'From GeoInvesting to MS Microcaps',accent:'#E6B65B',motif:'timeline'},
 {file:'conferences',eyebrow:'CONFERENCE CIRCUIT',lines:['Meet the Companies.','Hear the Story.'],sub:'Virtual company sessions · Investor discussions',accent:'#EBC47A',motif:'play'},
 {file:'december-2026',eyebrow:'LIVE VIRTUAL MICROCAP CONFERENCE',lines:['December 15–16,','2026'],sub:'Company presentations · Fireside chats · Investor insights',accent:'#F0BD6A',motif:'play'},
 {file:'research-hub',eyebrow:'DECEMBER 15–16, 2026',lines:['Conference','Research Hub'],sub:'Pre-conference research · Company news · InfoArb',accent:'#78C8B2',motif:'cards'},
 {file:'archive',eyebrow:'CONFERENCE CIRCUIT',lines:['Conference','Video Archive'],sub:'Watch presentations, pitches and investor discussions',accent:'#EBC47A',motif:'play'},
 {file:'for-companies',eyebrow:'CONFERENCE CIRCUIT / FOR COMPANIES',lines:['Get Your Company','In Front of Investors'],sub:'What participating companies can expect',accent:'#7ED3BA',motif:'orbit'}
];
const esc=s=>String(s).replace(/[&<>"']/g,ch=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&apos;'}[ch]));
function decorative(motif,accent){
 const common='<circle cx="994" cy="321" r="218" fill="none" stroke="#588BA2" stroke-width="1" opacity=".23"/><circle cx="994" cy="321" r="155" fill="none" stroke="#6D9BAB" stroke-width="1" opacity=".23"/>';
 const orbit='<ellipse cx="991" cy="311" rx="270" ry="138" transform="rotate(-29 991 311)" fill="none" stroke="'+accent+'" stroke-width="10" opacity=".8"/><circle cx="1158" cy="176" r="15" fill="'+accent+'"/><circle cx="862" cy="412" r="10" fill="#68C8BD"/>';
 const bars='<rect x="878" y="369" width="32" height="100" rx="6" fill="#72CED0"/><rect x="929" y="311" width="32" height="158" rx="6" fill="#8CD6CF"/><rect x="980" y="253" width="32" height="216" rx="6" fill="'+accent+'"/><rect x="1031" y="195" width="32" height="274" rx="6" fill="#F3E4B6"/>';
 const cards='<rect x="821" y="207" width="318" height="82" rx="12" fill="#123C54" stroke="#79A7B1" stroke-width="2"/><rect x="845" y="229" width="90" height="13" rx="6" fill="'+accent+'"/><rect x="845" y="251" width="226" height="8" rx="4" fill="#5C8D9D"/><rect x="849" y="314" width="318" height="82" rx="12" fill="#14475C" stroke="#79A7B1" stroke-width="2"/><rect x="873" y="336" width="145" height="13" rx="6" fill="#A3D7D3"/><rect x="873" y="358" width="215" height="8" rx="4" fill="#56899A"/><rect x="805" y="420" width="318" height="82" rx="12" fill="#19546A" stroke="#79A7B1" stroke-width="2"/><rect x="829" y="441" width="110" height="13" rx="6" fill="'+accent+'"/><rect x="829" y="464" width="218" height="8" rx="4" fill="#73A2AD"/>';
 const timeline='<path d="M843 389 H1139" stroke="'+accent+'" stroke-width="5"/><circle cx="843" cy="389" r="18" fill="#113C54" stroke="'+accent+'" stroke-width="6"/><circle cx="1002" cy="389" r="18" fill="#113C54" stroke="#86D1CB" stroke-width="6"/><circle cx="1139" cy="389" r="18" fill="#113C54" stroke="'+accent+'" stroke-width="6"/><path d="M843 298v65m159-122v122m137-107v107" stroke="#72A4AF" stroke-width="3" stroke-dasharray="7 9"/>';
 const play='<circle cx="992" cy="325" r="161" fill="#154B63" stroke="'+accent+'" stroke-width="8"/><circle cx="992" cy="325" r="116" fill="#1F5B72" stroke="#7CC6C0" stroke-width="3"/><path d="M953 254 L953 396 L1077 325Z" fill="'+accent+'"/>';
 return common+(motif==='play'?play:motif==='cards'?cards:motif==='timeline'?timeline:orbit+bars);
}
// Approved minimal editorial conference artwork, adapted for each sharing format.
function conferenceEditorial(squareSafe=false){
 const bg='<rect width="1200" height="630" fill="#092638"/>';
 if(squareSafe)return `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">${bg}
 <circle cx="1030" cy="330" r="410" fill="#0c3c48"/>
 <g font-family="Georgia,DejaVu Serif,serif" text-anchor="middle">
 <text x="600" y="70" fill="#fff" font-size="26" font-weight="bold">MS Microcaps + GeoInvesting</text>
 <text x="600" y="105" fill="#d2e3e6" font-size="22" font-style="italic">Powered by InfoArb Monitor</text>
 <text x="600" y="185" fill="#fff" font-size="48" font-weight="bold">Virtual Microcap</text>
 <text x="600" y="242" fill="#fff" font-size="54" font-weight="bold">Conference</text>
 <rect x="420" y="270" width="360" height="66" fill="none" stroke="#f3c66e" stroke-width="2"/>
 <text x="600" y="316" fill="#f3c66e" font-size="42" font-weight="bold">Dec. 15–16</text>
 </g>
 <circle cx="600" cy="433" r="67" fill="#0c3c48" stroke="#f3c66e" stroke-width="6"/>
 <path d="M582 397 L582 469 L638 433Z" fill="#f3c66e"/>
 <text x="600" y="555" text-anchor="middle" fill="#d2e3e6" font-size="22" font-family="Arial,Helvetica,sans-serif">Company sessions · Investor discussions</text>
 </svg>`;
 return `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">${bg}
 <ellipse cx="1130" cy="325" rx="420" ry="505" fill="#0c3c48"/>
 <rect x="74" y="84" width="7" height="78" fill="#f3c66e"/>
 <text x="106" y="114" fill="#fff" font-family="Georgia,DejaVu Serif,serif" font-weight="bold" font-size="37">MS Microcaps + GeoInvesting</text>
 <text x="106" y="158" fill="#d2e3e6" font-family="Arial,Helvetica,sans-serif" font-style="italic" font-size="28">Powered by InfoArb Monitor</text>
 <g fill="#fff" font-family="Georgia,DejaVu Serif,serif" font-weight="bold">
 <text x="74" y="268" font-size="69" letter-spacing="-2">Virtual Microcap</text>
 <text x="74" y="350" font-size="76" letter-spacing="-2">Conference</text>
 </g>
 <rect x="76" y="396" width="302" height="70" fill="none" stroke="#f3c66e" stroke-width="2"/>
 <text x="227" y="445" text-anchor="middle" fill="#f3c66e" font-family="Georgia,DejaVu Serif,serif" font-size="46" font-weight="bold">Dec. 15–16</text>
 <text x="76" y="539" fill="#d2e3e6" font-family="Arial,Helvetica,sans-serif" font-size="28">Company sessions <tspan fill="#f3c66e"> • </tspan> Investor discussions</text>
 <circle cx="973" cy="320" r="151" fill="none" stroke="#f3c66e" stroke-width="8"/>
 <path d="M940 253 L940 387 L1050 320Z" fill="#f3c66e"/>
 </svg>`;
}

function svg(d){
 if(d.file==='conferences'||d.file==='december-2026')return conferenceEditorial();
 const titleSize=(d.lines.some(x=>x.length>20)?60:69);
 const title=d.lines.map((line,i)=>'<text x="70" y="'+(288+i*86)+'" fill="#F8FAFA" font-size="'+titleSize+'" font-weight="800" letter-spacing="-2" font-family="Arial,Helvetica,sans-serif">'+esc(line)+'</text>').join('');
 return `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">
<defs><linearGradient id="bg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#0C293F"/><stop offset=".64" stop-color="#10364C"/><stop offset="1" stop-color="#15526B"/></linearGradient><clipPath id="frame"><rect width="1200" height="630" rx="0"/></clipPath></defs>
<g clip-path="url(#frame)"><rect width="1200" height="630" fill="url(#bg)"/>
<circle cx="1009" cy="306" r="330" fill="#2A667E" opacity=".17"/>
<path d="M0 531 H1200" stroke="#4C7689" stroke-width="2" opacity=".55"/>
<path d="M56 98 H444" stroke="#D6AC60" stroke-width="3" opacity=".7"/>
${decorative(d.motif,d.accent)}
<rect x="57" y="61" width="15" height="15" rx="3" fill="${d.accent}"/><text x="87" y="77" fill="#F6FBFA" font-size="26" font-weight="800" font-family="Arial,Helvetica,sans-serif">MS Microcaps</text><text x="267" y="77" fill="#A6D1CE" font-size="22" font-weight="700" font-family="Arial,Helvetica,sans-serif">+ GeoInvesting</text><text x="1130" y="77" text-anchor="end" fill="#D6E9EA" font-size="22" font-weight="600" font-family="Arial,Helvetica,sans-serif">Powered by <tspan fill="#78C8B2" font-weight="800">InfoArb Monitor</tspan></text>
<text x="70" y="174" fill="${d.accent}" font-size="22" font-weight="800" letter-spacing="2" font-family="Arial,Helvetica,sans-serif">${esc(d.eyebrow)}</text>
${title}
<text x="70" y="482" fill="#D6E9EA" font-size="27" font-weight="500" font-family="Arial,Helvetica,sans-serif">${esc(d.sub)}</text>
<text x="70" y="579" fill="#BBDBE1" font-size="21" font-weight="700" font-family="Arial,Helvetica,sans-serif">RESEARCH   ·   CONFERENCES   ·   TOOLS</text>
<circle cx="1111" cy="569" r="8" fill="${d.accent}"/>
</g></svg>`;
}
for(const d of designs){
 const output=path.join(outDir,d.file+'.png');
 await sharp(Buffer.from(svg(d))).png({compressionLevel:9}).toFile(output);
 console.log('Generated social image:',output);
}


// Companion OG card: key information stays inside the middle 630px square.
// Slack and other apps may crop the 1200×630 preview to a square on the right.
const ogTitles={
 'default':['MS Microcaps','+ GeoInvesting'],
 'home':['Microcap Investing','Ecosystem'],
 'products':['Our Investing','Ecosystem'],
 'story':['Our Story'],
 'conferences':['Conference','Circuit'],
 'december-2026':['Dec 15–16, 2026','Virtual Conference'],
 'research-hub':['Conference','Research Hub'],
 'archive':['Conference','Video Archive'],
 'for-companies':['For Companies']
};
function ogSvg(d){
 if(d.file==='conferences'||d.file==='december-2026')return conferenceEditorial(true);
 const lines=ogTitles[d.file];
 const longLine=lines.some(line=>line.length>17);
 const fontSize=longLine?57:76;
 const yFirst=lines.length===1?336:303;
 const titleLines=lines.map((line,i)=>
  '<text x="600" y="'+(yFirst+i*88)+'" text-anchor="middle" fill="#fff" font-family="Arial,Helvetica,sans-serif" font-weight="800" font-size="'+fontSize+'" letter-spacing="-2">'+esc(line)+'</text>'
 ).join('');
 return `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">
  <defs>
   <linearGradient id="ogbg" x1="0" y1="0" x2="1" y2="1">
    <stop stop-color="#0B2A40"/><stop offset=".58" stop-color="#124159"/><stop offset="1" stop-color="#0B2A40"/>
   </linearGradient>
  </defs>
  <rect width="1200" height="630" fill="url(#ogbg)"/>
  <circle cx="600" cy="319" r="275" fill="none" stroke="#5E9A9E" stroke-width="3" opacity=".28"/>
  <ellipse cx="600" cy="319" rx="292" ry="183" transform="rotate(-29 600 319)" fill="none" stroke="${d.accent}" stroke-width="7" opacity=".8"/>
  <rect x="306" y="49" width="588" height="532" rx="30" fill="#0B2A40" fill-opacity=".63" stroke="#81A9AC" stroke-opacity=".28" stroke-width="2"/>
  <rect x="460" y="120" width="280" height="5" rx="2.5" fill="${d.accent}"/>
  <text x="600" y="192" text-anchor="middle" fill="#E4F3F3" font-family="Arial,Helvetica,sans-serif" font-weight="800" font-size="24">MS Microcaps + GeoInvesting</text>
  ${titleLines}
  <text x="600" y="481" text-anchor="middle" fill="${d.accent}" font-family="Arial,Helvetica,sans-serif" font-weight="800" font-size="23">Powered by InfoArb Monitor</text>
  <rect x="460" y="514" width="280" height="4" rx="2" fill="${d.accent}" opacity=".8"/>
 </svg>`;
}
for(const d of designs){
 const output=path.join(outDir,d.file+'-og.png');
 await sharp(Buffer.from(ogSvg(d))).png({compressionLevel:9}).toFile(output);
 console.log('Generated square-crop-safe OG image:',output);
}
