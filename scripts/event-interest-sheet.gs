// Deploy as a Google Apps Script web app running as the sheet owner.
// Set script properties SHEET_ID and EVENT_INTEREST_SHEET_SECRET. Share the sheet with Kate.
function doPost(e) {
  const reply = body => ContentService.createTextOutput(JSON.stringify(body)).setMimeType(ContentService.MimeType.JSON);
  const cfg=PropertiesService.getScriptProperties();
  let p;try{p=JSON.parse(e.postData.contents);}catch(err){return reply({ok:false});}
  const secret=cfg.getProperty('EVENT_INTEREST_SHEET_SECRET');
  if(!secret||p.secret!==secret||!['january-2027','february-2027'].includes(p.event_id)||!p.email)return reply({ok:false});
  const lock=LockService.getScriptLock();
  try {
    lock.waitLock(10000);
    const ss=SpreadsheetApp.openById(cfg.getProperty('SHEET_ID'));
    const sheet=ss.getSheetByName('Event Interest')||ss.insertSheet('Event Interest');
    if(!sheet.getLastRow())sheet.appendRow(['Timestamp','Event','First name','Last name','Email','Phone','Likelihood','Role','Source','Presenter lead','Updated']);
    const rows=sheet.getDataRange().getValues();
    const email=String(p.email).trim().toLowerCase();
    const existing=rows.findIndex((r,i)=>i>0&&r[1]===p.event_id&&String(r[4]).toLowerCase()===email);
    // Prevent spreadsheet formula injection through user-submitted content.
    const cell=v=>/^[=+\-@\t\r]/.test(String(v||''))?"'"+v:String(v||'');
    const now=new Date();
    const values=[existing>0?rows[existing][0]:now,p.event_id,cell(p.first_name),cell(p.last_name),cell(email),cell(p.phone),cell(p.likelihood),cell(p.role),cell(p.src),p.role==='Company interested in presenting'?'YES':'',now];
    if(existing>0)sheet.getRange(existing+1,1,1,values.length).setValues([values]);else sheet.appendRow(values);
    SpreadsheetApp.flush();
    return reply({ok:true});
  }catch(err){return reply({ok:false});}finally{if(lock.hasLock())lock.releaseLock();}
}
