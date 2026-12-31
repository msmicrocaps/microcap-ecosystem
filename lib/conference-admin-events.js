// Add future forms here; their event IDs become tabs and their fields become columns.
const common = [['submitted_at','Submitted at (UTC)'],['submission_id','Submission ID'],['email','Email']];
const ending = [['src','Source'],['environment','Environment']];
const choices = [['tickers','Selected tickers'],['companies','Selected companies']];
export const adminEvents = [
 {id:'december-2026-one-on-ones',title:'December 2026 Post-Conference One-on-Ones',columns:[...common,['first_name','First name'],...choices,...ending],sheetId:'117MPf28aeal2wHiPgzIaW-ODpZXWAug4ozVve9kl3BQ',sheetTab:'December 2026 – Vercel Requests'},
 {id:'other-company-suggestions',title:'Other Company Suggestions',columns:[...common,['first_name','First name'],['suggestions','Suggested companies'],...ending,['utm_source','UTM source'],['utm_medium','UTM medium'],['utm_campaign','UTM campaign']],sheetId:'117MPf28aeal2wHiPgzIaW-ODpZXWAug4ozVve9kl3BQ',sheetTab:'Other Company Suggestions – Vercel'},
 {id:'january-2027',title:'January 2027 Requests (Historical)',columns:[...common,['full_name','Full name'],...choices,['suggestions','Suggested companies'],['investor_type','Investor type'],['questions','Questions for management'],...ending,['utm_source','UTM source'],['utm_medium','UTM medium'],['utm_campaign','UTM campaign']],sheetId:'117MPf28aeal2wHiPgzIaW-ODpZXWAug4ozVve9kl3BQ',sheetTab:'January 2027 – Vercel Requests'},
 {id:'february-2027',title:'February 2027 Prime Microcaps Conference',columns:[...common,['first_name','First name'],['last_name','Last name'],['phone','Phone'],['likelihood','Likelihood of attending'],['role','Role'],...ending],sheetId:'1ARwTTu0YuP-zRX290ohUEDcwmFAgKvGPb5kbkyy1ZJ8'}
];
export const getAdminEvent = id=>adminEvents.find(e=>e.id===id);
export function recordValue(record,key){
 if(key==='tickers')return (record.selected||[]).map(c=>c.ticker).join(', ');
 if(key==='companies')return (record.selected||[]).map(c=>c.name).join(', ');
 if(key==='suggestions')return (record.suggestions||[]).join(', ');
 return String(record[key]??'');
}
