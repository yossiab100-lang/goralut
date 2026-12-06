// שכבה 336: כותרת ההדפסה - רגע ההטלה כתאריך, לא [object Object]
const {JSDOM}=require('jsdom');const fs=require('fs');
const dom=new JSDOM(fs.readFileSync('/home/claude/goralot_v24.html','utf8'),
  {runScripts:'dangerously',pretendToBeVisual:true,url:'https://x.local/'});
const w=dom.window; w.alert=()=>{}; w.print=()=>{};
(async()=>{
  await new Promise(r=>setTimeout(r,3000));
  let f=0; const chk=(ok,m)=>{console.log((ok?'  OK ':'  !! ')+m);if(!ok)f++;};
  chk(w.eval('APP_BUILD_INFO.layer')>=336,'layer >= 336');
  const hdr=w.eval(`(function(){ printHdr310(); return document.getElementById('print-hdr-310').textContent; })()`);
  console.log('  כותרת: '+String(hdr).slice(0,110));
  chk(String(hdr).indexOf('[object Object]')<0,'אין [object Object]');
  chk(/שכבה 33[6-9]/.test(String(hdr)),'שכבה נכונה בכותרת');
  chk(String(hdr).indexOf('שעון ירושלים')>=0||/\d{1,2}\.\d{1,2}\.\d{4}/.test(String(hdr)),'רגע ההטלה מוצג כתאריך/מקור');
  const aud=w.eval('typeof runAllAudits285==="function"?runAllAudits285():"אין"');
  chk(String(aud).indexOf('נכשל')<0,'runAllAudits285 ירוק');
  console.log(f===0?'כל בדיקות שכבה 336 עברו':'נכשלו: '+f);
  process.exit(f===0?0:1);
})().catch(e=>{console.error('FATAL',e);process.exit(1);});
