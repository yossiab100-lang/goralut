// שכבה 337: אינדקס החיפוש מכסה את המשפחות שהיו מחוץ אליו
const {JSDOM}=require('jsdom');const fs=require('fs');
const dom=new JSDOM(fs.readFileSync('/home/claude/goralot_v24.html','utf8'),
  {runScripts:'dangerously',pretendToBeVisual:true,url:'https://x.local/'});
const w=dom.window; w.alert=()=>{}; w.print=()=>{};
(async()=>{
  await new Promise(r=>setTimeout(r,3000));
  let f=0; const chk=(ok,m)=>{console.log((ok?'  OK ':'  !! ')+m);if(!ok)f++;};
  chk(w.eval('APP_BUILD_INFO.layer')>=337,'layer >= 337');
  const units=JSON.parse(JSON.stringify(w.eval('buildContentIndex287()')));
  chk(units.length>=890,'האינדקס גדל: '+units.length+' יחידות (היה 758)');
  const has=(frag)=>units.some(u=>(u.txt||'').includes(frag)||JSON.stringify(u).includes(frag));
  chk(has('דבר זה שאתה מתיירא ממנו'),'אחיתופל תשובה 1 באינדקס');
  chk(units.filter(u=>u.g==='גורל אחיתופל - התשובות').length===117,'117 תשובות אחיתופל');
  chk(has('תהר ותלד'),'עקרה באינדקס');
  chk(has('יהיה זכר, ואם זוגות נקבה'),'מעוברת באינדקס');
  chk(has('הכי טוב מכולם'),'מתושלח (לשון פולק) באינדקס');
  chk(has('יחדיו יחיו יחדיו ימותו'),'זוגי/אי-זוגי באינדקס');
  chk(units.some(u=>u.g&&u.g.indexOf('שבזי')>=0),'שבזי באינדקס');
  chk(units.some(u=>String(u.src||'').indexOf('ילקוט')>=0),'ייחוס לילקוט קיים (היה 0)');
  const aud=w.eval('typeof runAllAudits285==="function"?runAllAudits285():"אין"');
  chk(String(aud).indexOf('נכשל')<0,'runAllAudits285 ירוק');
  console.log(f===0?'כל בדיקות שכבה 337 עברו':'נכשלו: '+f);
  process.exit(f===0?0:1);
})().catch(e=>{console.error('FATAL',e);process.exit(1);});
