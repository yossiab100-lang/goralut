// שכבה 335: צבע פסקאות הכותרת הכהה - קרם, לא #444 הגלובלי
const {JSDOM}=require('jsdom');const fs=require('fs');
const src=fs.readFileSync('/home/claude/goralot_v24.html','utf8');
const dom=new JSDOM(src,{runScripts:'dangerously',pretendToBeVisual:true,url:'https://x.local/'});
const w=dom.window; w.alert=()=>{}; w.print=()=>{};
(async()=>{
  await new Promise(r=>setTimeout(r,3000));
  let f=0; const chk=(ok,m)=>{console.log((ok?'  OK ':'  !! ')+m);if(!ok)f++;};
  chk(w.eval('APP_BUILD_INFO.layer')>=335,'layer >= 335');
  chk(src.indexOf('.hdr p{ color:#f5e6c8; }')>=0,'כלל .hdr p קיים');
  chk(/p\{font-size:0\.75rem;line-height:1\.7;margin-bottom:6px;color:#444\}/.test(src),'הכלל הגלובלי לא שונה');
  // הכלל הייעודי מופיע אחרי הגלובלי (סדר + ספציפיות)
  chk(src.indexOf('.hdr p{ color:#f5e6c8; }')>src.indexOf('color:#444}p:last-child'),'סדר הכללים נכון');
  const aud=w.eval('typeof runAllAudits285==="function"?runAllAudits285():"אין"');
  chk(String(aud).indexOf('נכשל')<0,'runAllAudits285 ירוק');
  console.log(f===0?'כל בדיקות שכבה 335 עברו':'נכשלו: '+f);
  process.exit(f===0?0:1);
})().catch(e=>{console.error('FATAL',e);process.exit(1);});
