import {companyClassifications} from './companyClassifications.js';
// Corrected November 16, 2026 conference workbook. Source conference titles and dates preserved.
// FRTU and TXRP intentionally excluded at user request (no recordings).
// FTG.TO + VLN.TO share one Robert Gignac video and are a combined two-pitch session.
// Vanck Zhu and Darryll Dewan are part of March 2025 (dates corrected at user's request).
// A video ID does not prove that Vimeo permits public embedding.
export const conferenceCatalog=[
{id:"june-2024",name:"June 2024 Conference (Virtual)",format:"Virtual",sessions:`
2024-06-12|LAKE|Lakeland Industries, Inc.|Company Presentation|Roger Shannon|CFO|959571202
2024-06-12|FTLF|FitLife Brands, Inc.|Company Presentation|Dayton Judd|CEO|959570669
2024-06-12|MOJO|Equator Beverage Company|Company Presentation|Glenn Simpson|CEO|959571625
2024-06-12|FACO|First Acceptance Corporation|Company Presentation|Kenneth Russel; Brian Dickman; Michael Bodayle|CEO; CFO; VP|959570105
2024-06-12|--|--|Investor Insight|Sebastian Krog|Investor|959572055`},
{id:"march-2025",name:"March 2025 Conference (Virtual)",format:"Virtual",sessions:`
2025-03-03|MRAI|Marpai, Inc.|Company Presentation|Steve Johnson|CEO|1062895172
2025-03-03|HQI|HireQuest, Inc.|Company Presentation|Richard Hermanns|Chairman, CEO & President|1062896725
2025-03-03|--|--|Investor Insight|John Sutter|Investor|1062893230
2025-03-04|BOF|BranchOut Food Inc.|Company Presentation|Eric Healy|Chairman & CEO|1062955828
2025-03-04|ACCS|ACCESS Newswire Inc.|Company Presentation|Brian Balbirnie|CEO & President|1062955724
2025-03-04|USAQ|QHSLab, Inc.|Company Presentation|Troy Grogan|Chairman, CEO, President & Director|1062901914
2025-03-04|--|--|Investor Insight|Sahil Khetpal|Co-Founder (TIKR)|1062955895
2025-03-04|--|--|Investor Insight|Kris Tuttle|Founder (IPO Candy)|1062901775
2025-03-04|--|--|InfoArb Case Study|Maj Soueidan|Investor|1062901872
2025-03-05|LAKE|Lakeland Industries, Inc.|Company Presentation|Jim Jenkins; Roger Shannon|CEO; CFO|1063133734
2025-03-05|IEHC|IEH Corporation|Company Presentation|David Offerman|Chairman, CEO, President & Director|1063132933
2025-03-05|CCEL|Cryo-Cell International, Inc.|Company Presentation|David Portnoy|Chairman & CEO|1063132245
2025-03-05|FPAY|FlexShopper, Inc.|Company Presentation|Harold Russell Heiser, Jr.|CEO & CFO|1063132533
2025-03-05|INX.V|Intouch Insight Ltd.|Company Presentation|Cameron Watt|CEO, President & Director|1063133232
2025-03-05|--|--|Special Guest|Abinand Rangesh|CEO (TGEN)|1065220823
2025-03-06|QUIK|QuickLogic Corporation|Company Presentation|Brian Faith|CEO & President|1063511595
2025-03-06|MIND|MIND Technology, Inc.|Company Presentation|Robert Capps|CEO & President|1063511396
2025-03-06|DAIO|Data I/O Corporation|Company Presentation|Bill Wentworth|CEO & President|1063511184
2025-03-06|BLM.V|BluMetric Environmental Inc.|Company Presentation|Scott MacFabe|CEO|1063510863
2025-03-07|BRM.V|BioRem Inc.|Company Presentation|Derek Webb|CEO & President|1063843697
2025-03-07|FTG.TO|Firan Technology Group Corporation|Company Presentation|Bradley Bourne|CEO|1063843736
2025-03-06|--|--|Investor Insight|Vanck Zhu|Investor|1063512078
2025-03-07|--|--|Spotlight Speaker|Darryll Dewan|CEO, President & Director (TSSI)|1063843811
`},
{id:"october-2025",name:"October 2025 Conference (Virtual, Defense Theme)",format:"Virtual",sessions:`
2025-10-27|MPTI|M-tron Industries, Inc.|Company Presentation|Cameron Pforr|CEO|1131302307
2025-10-27|VELO|Velo3D, Inc.|Company Presentation|Arun Jeldi|CEO|1131302773
2025-10-27|IMP.TO|Intermap Technologies Corporation|Company Presentation|Patrick Blott|CEO|1131302184
2025-10-27|BLM.V|BluMetric Environmental Inc.|Company Presentation|Scott MacFabe|CEO|1131302018
2025-10-27|CMI.V|C-Com Satellite Systems Inc.|Company Presentation|Leslie Klein|CEO|1131302090
2025-10-28|BOSC|B.O.S. Better Online Solutions Ltd.|Company Presentation|Eyal Cohen|CEO|1131661574
2025-10-28|IEHC|IEH Corporation|Company Presentation|David Offerman|CEO|1131661485
2025-10-28|FTG.TO|Firan Technology Group Corporation|Company Presentation|Brad Bourne|CEO|1131661385
2025-10-28|HAI.TO|Haivision Systems Inc.|Company Presentation|Mirko Wicha|CEO|1131661638
2025-10-28|AUUA.V|Aluula Composites Inc|Company Presentation|Sage Berryman|CEO|1131661708
2025-10-29|MPTI|M-Tron Industries Inc|Stock Pitch|Kyle Adams|Investor|1132044959
2025-10-29|FTG.TO, VLN.TO|Firan Technology Group Corp & Velan Inc|Stock Pitch|Robert Gignac|Investor|1132045186
2025-10-29|AUUA.V|Aluula Composites Inc|Stock Pitch|Meredith Brill|Investor|1132045124
2025-10-29|--|--|Roundtable|Maj Soueidan, Nicholas Cortellucci, Sebastian Krog|Investors|1132045018`},
{id:"march-2026",name:"March 2026 Conference (In-person)",format:"In person",sessions:`
2026-03-13|QBAK|Qualstar Corporation|Company Presentation|Steven Bronson|CEO, President & Director|1184046518
2026-03-13|ELWT|Elauwit Connection, Inc. Common Stock|Company Presentation|Dan McDonough|Chairman & Co-Founder|1184046374
2026-03-13|BOF|BranchOut Food Inc.|Company Presentation|Eric Healy|Chairman & CEO|1184045173
2026-03-13|ASYS|Amtech Systems, Inc.|Company Presentation|Bob Daigle|Chairman & CEO|1184045991
2026-03-13|BQE.V|BQE Water Inc.|Company Presentation|Peter Gleeson|Chairman|1184046444
2026-03-13|LOVE.TO|Cannara Biotech Inc.|Company Presentation|Niko Sosiak|CFO|1184045596
`},
{id:"august-2026",name:"August 2026 Conference (Virtual)",format:"Virtual",sessions:`
2026-08-04|IFA.TO|iFabric Corp.|Company Presentation|Hylton Karon|CEO & President|1216454531
2026-08-04|DNG.TO|Dynacor Group Inc.|Company Presentation|Ruth Hana|Director of IR|1216454347
2026-08-04|BEW.V|BeWhere Holdings Inc.|Company Presentation|Owen Moore|CEO & President|1216454345
2026-08-04|WOLF.V|Grey Wolf Health Corp.|Company Presentation|Angela Cechetto|CEO|1216454348
2026-08-04|ALCH.V|Alchemy Labs Inc.|Company Presentation|Khanjan Desai; Douglas Lawson|CEO; CFO|1216454346
2026-08-05|LINK|Interlink Electronics, Inc.|Company Presentation|Steven Bronson|CEO & President|1216518980
2026-08-05|BUKS|Butler National Corp|Stock Pitch|Lee Roach|Investor|1216518920
2026-08-05|AMNF|Armanino Foods Of Distinction Inc|Stock Pitch|Ben Brostoff|Investor|1216518917
2026-08-05|ESP|Espey MFG & Electronics Corp|Stock Pitch|Multibagger Mike|Investor|1216518966
2026-08-05|CSH-UN.TO|Chartwell Retirement Residences|Stock Pitch|Aurelion Research|Investor|1216518918
2026-08-05|OMSE|OMS Energy Technologies Inc|Stock Pitch|Gurkirat Singh|Investor|1216518919
2026-08-06|RFIL|RF Industries, Ltd.|Company Presentation|Robert Dawson|CEO|1216521852
2026-08-06|PDEX|Pro-Dex, Inc.|Company Presentation|Rick Van Kirk|CEO & President|1216521850
2026-08-06|BESS|Bimergen Energy Corporation|Company Presentation|Bob Brilon|Co-CEO & CFO|1216521853
2026-08-06|--|--|Roundtable|Maj Soueidan, Gurkirat Singh, John Cormier, Diego La Torre, Paul of Singularity Research|Investors|1216521851
2026-08-07|RFIL|RF Industries Ltd|Stock Pitch|Maj Soueidan|Investor|1216759973
2026-08-04|URL.CN|NameSilo Technologies Corp.|Company Presentation|Paul Andreola|CEO, President & Director|1216454539`},
{id:"october-2026",name:"October 2026 Conference (Virtual)",format:"Virtual",sessions:`
2026-10-27|COV.V|Covalon Technologies Ltd.|Company Presentation|Brent Ashton|CEO & Director|1241697911
2026-10-27|CDTI|CDTi Advanced Materials, Inc.|Company Presentation|Matthew Beale|CEO & Director|1241696760
2026-10-27|CNS.L|Corero Network Security plc|Company Presentation|Carl Herberger|CEO & Director|1241696758
2026-10-27|CLIR|ClearSign Technologies Corporation|Company Presentation|Colin James Deller|CEO & Director|1241696759
2026-10-27|YTY.V|Wi2Wi Corp|Stock Pitch|Diego La Torre|Investor|1241696757`}
];
// Verified U.S. OTC ordinary-share trading symbols for Canadian-listed companies.
// These are generally OTC counterparts, not necessarily depositary receipts (ADRs).
// Sources checked Nov 16, 2026: issuer investor-relations pages, OTC Markets, SEC,
// MarketScreener and FT market listings. WOLF.V intentionally omitted: no verified OTC alias.
export const canadianToUsTicker = {
  'INX.V':'INXSF',
  'BLM.V':'BLMWF',
  'BRM.V':'BIRMF',
  'FTG.TO':'FTGFF',
  'IMP.TO':'ITMSF',
  'CMI.V':'CYSNF',
  'HAI.TO':'HAIVF',
  'AUUA.V':'AUUAF',
  'VLN.TO':'VLNSF',
  'BQE.V':'BTQNF',
  'LOVE.TO':'LOVFF',
  'IFA.TO':'IFABF',
  'DNG.TO':'DNGDF',
  'BEW.V':'BEWFF',
  'ALCH.V':'ALCLF',
  'CSH-UN.TO':'CWSRF',
  'URL.CN':'URLOF',
  'COV.V':'CVALF',
  'YTY.V':'ISEYF'
};
const categoryFor=(type)=>type==='Company Presentation'?'Company Presentations':type==='Stock Pitch'?'Stock Pitches':type==='Roundtable'?'Roundtables':type==='Investor Insight'?'Investor Insights':'Expert Insights';
const spotlightSession={
 id:'june-2026-expert-insights-0',eventId:'june-2026-expert-insights',
 eventName:'June 2026 Expert Insights',date:'2026-06-04',
 symbol:'',symbols:[],primarySymbols:[],usSymbols:[],company:'',
 sessionType:'Expert Insight',category:'Expert Insights',classifications:[],
 presenter:'John Sutter',role:'Attorney',
 vimeoId:'1200500726',vimeoLink:'https://vimeo.com/1200500726',
 embedUrl:'https://player.vimeo.com/video/1200500726',
 infoarbProfiles:[],infoarbProfile:'',
 title:'John Sutter on the Andrew Left conviction',order:0
};
export const archiveEvents=conferenceCatalog.map(({id,name,format,sessions})=>{
 const rows=sessions.trim().split('\n').map(line=>line.split('|'));
 const dates=rows.map(row=>row[0]).sort();
 return {id,name,format,dates:[dates[0],dates[dates.length-1]],year:name.match(/20\d{2}/)?.[0]||'',count:rows.length};
}).concat([{id:'june-2026-expert-insights',name:'June 2026 Expert Insights',format:'Standalone discussion',dates:['2026-06-04','2026-06-04'],year:'2026',count:1,isSpecial:true}]);
export const archiveSessions=conferenceCatalog.flatMap(({id,name,sessions})=>sessions.trim().split('\n').map((line,index)=>{
 const [date,symbol,company,sessionType,presenter,role,vimeoId]=line.split('|');
 const hasSymbol=symbol!=='--';
 const primaryTickers=hasSymbol?symbol.split(',').map(x=>x.trim()).filter(Boolean):[];
 const usSymbols=primaryTickers.map(t=>canadianToUsTicker[t]).filter(Boolean);
 const tickers=[...primaryTickers,...usSymbols.filter(t=>!primaryTickers.includes(t))];
 const classifications=primaryTickers.map(ticker=>companyClassifications[ticker]?{ticker,...companyClassifications[ticker]}:null).filter(Boolean);
 const hasVimeo=/^\d+$/.test(vimeoId);
 return {
  id:`${id}-${index}`,eventId:id,eventName:name,date,
  symbol:hasSymbol?symbol:'',symbols:tickers,primarySymbols:primaryTickers,usSymbols,company:company==='--'?'':company,sessionType,category:categoryFor(sessionType),
  classifications,
  presenter,role,vimeoId:hasVimeo?vimeoId:'',vimeoLink:hasVimeo?`https://vimeo.com/${vimeoId}`:'',
  embedUrl:hasVimeo?`https://player.vimeo.com/video/${vimeoId}`:'',
  infoarbProfiles:primaryTickers.map(ticker=>({ticker,url:`https://monitor.infoarb.io/shared/company?ticker=${encodeURIComponent(ticker)}`})),
  infoarbProfile:primaryTickers.length===1?`https://monitor.infoarb.io/shared/company?ticker=${encodeURIComponent(primaryTickers[0])}`:'',
  title:vimeoId==='1132045186'?'Two Stock Pitches: Firan Technology Group (FTG.TO) & Velan (VLN.TO) — Robert Gignac':hasSymbol?company:`${sessionType} with ${presenter}`,
  order:index
 }
})).concat([spotlightSession]).sort((a,b)=>b.date.localeCompare(a.date)||a.order-b.order);
