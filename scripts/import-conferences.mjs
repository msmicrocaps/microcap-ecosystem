/** Build-time import of locally exported CSV tabs, one file per conference.
 * Example: data/conferences/2026-12-15 Prime Microcaps Virtual Conference.csv
 * No direct public Google Sheet credentials or runtime requests.
 */
import fs from 'node:fs';import path from 'node:path';
const root='data/conferences',out='src/data/sessions.json';
function parseCSV(source){let rows=[],row=[],cell='',quoted=false;for(let i=0;i<source.length;i++){const c=source[i];if(c==='"'){if(quoted&&source[i+1]==='"'){cell+='"';i++}else quoted=!quoted;}else if(c===','&&!quoted){row.push(cell);cell=''}else if((c==='\n'||c==='\r')&&!quoted){if(c==='\r'&&source[i+1]==='\n')i++;row.push(cell);if(row.some(Boolean))rows.push(row);row=[];cell=''}else cell+=c;}row.push(cell);if(row.some(Boolean))rows.push(row);return rows}
const names={date:'date',symbol:'symbol',ticker:'symbol',company:'company','vimeo link':'vimeoLink','video link':'vimeoLink','session type':'sessionType',presenter:'presenter','infoarb profile':'infoarbProfile','infoarb profile link':'infoarbProfile','session title':'sessionTitle',description:'description',access:'access','display order':'displayOrder'};
const secureUrl=(s)=>{if(!s)return '';try{let u=new URL(s);return u.protocol==='https:'?u.href:''}catch{return ''}};
function embedFor(url){try{let u=new URL(url);let host=u.hostname.toLowerCase();if(host==='vimeo.com'||host==='www.vimeo.com'){let id=u.pathname.split('/').filter(Boolean)[0];if(/^\d+$/.test(id)){let h=u.searchParams.get('h');return `https://player.vimeo.com/video/${id}${h?'?h='+encodeURIComponent(h):''}`;}}if(host==='player.vimeo.com'){let m=u.pathname.match(/^\/video\/(\d+)/);if(m)return u.href}if(['youtube.com','www.youtube.com','youtu.be'].includes(host)){let id=host==='youtu.be'?u.pathname.slice(1):u.searchParams.get('v');if(id&&/^[a-zA-Z0-9_-]{11}$/.test(id))return `https://www.youtube-nocookie.com/embed/${id}`}}catch{}return ''}
let all=[],warnings=[];
for(const file of fs.readdirSync(root).filter(f=>f.toLowerCase().endsWith('.csv')).sort()){
 const records=parseCSV(fs.readFileSync(path.join(root,file),'utf8').replace(/^\uFEFF/,''));if(!records.length)continue;
 const header=records.shift().map(x=>names[x.trim().toLowerCase()]||'');const conference=path.basename(file,'.csv');
 for(let ri=0;ri<records.length;ri++){let data={};records[ri].forEach((v,j)=>{if(header[j])data[header[j]]=v.trim()});if(!data.date&&!data.company&&!data.sessionTitle)continue;
 const access=(data.access||'unverified').toLowerCase();const link=secureUrl(data.vimeoLink),profile=secureUrl(data.infoarbProfile);
 if(data.vimeoLink&&!link)warnings.push(`${file} row ${ri+2}: invalid video URL`);
 if(data.infoarbProfile&&!profile)warnings.push(`${file} row ${ri+2}: invalid profile URL`);
 const embed=access==='public'?embedFor(link):'';if(access==='public'&&link&&!embed)warnings.push(`${file} row ${ri+2}: no supported video embed ID`);
 all.push({eventName:conference,date:data.date||'',symbol:data.symbol||'',company:data.company||'',vimeoLink:link,sessionType:data.sessionType||'Uncategorized',presenter:data.presenter||'',infoarbProfile:profile,sessionTitle:data.sessionTitle||'',description:data.description||'',access:['public','restricted','unverified'].includes(access)?access:'unverified',displayOrder:Number(data.displayOrder)||999,embedUrl:embed});
 }
}
all.sort((a,b)=>b.date.localeCompare(a.date)||a.displayOrder-b.displayOrder);fs.writeFileSync(out,JSON.stringify(all,null,2)+'\n');
console.log(`Imported ${all.length} conference sessions from ${root}.`);for(const w of warnings)console.warn('WARNING:',w);
