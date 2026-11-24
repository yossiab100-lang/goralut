// שכבה 334: ציטוט ההיתר (ווארשא תרס"ד עמ' 4) - כתיב הדפוס "בענינים התלוים"
const {JSDOM}=require('jsdom');const fs=require('fs');
const dom=new JSDOM(fs.readFileSync('/home/claude/goralot_v24.html','utf8'),
  {runScripts:'dangerously',pretendToBeVisual:true,url:'https://x.local/'});
const w=dom.window; w.alert=()=>{}; w.print=()=>{};
const sq=t=>String(t).replace(/[֑-ׇ]/g,'').replace(/[^א-ת]/g,'');
(async()=>{
  await new Promise(r=>setTimeout(r,3000));
  let f=0;
  const chk=(ok,m)=>{console.log((ok?'  OK ':'  !! ')+m);if(!ok)f++;};
  chk(w.eval('APP_BUILD_INFO.layer')>=334,'layer >= 334');
  const src=fs.readFileSync('/home/claude/goralot_v24.html','utf8');
  chk(src.indexOf('שאילת עצה בענינים התלוים במעשה האיש ובבחירתו')>=0,'ציטוט ההיתר בכתיב הדפוס (חסר)');
  chk(src.indexOf('בעניינים התלויים')<0,'הכתיב המלא הישן איננו עוד');
  // העד: הסריקה (OCR) נושאת את הכתיב החסר
  const A=sq(fs.readFileSync('/home/claude/srcs/asiriyot.txt','utf8'));
  chk(A.indexOf(sq('במעשה האיש ובבחירתו'))>=0,'עד עשיריות: במעשה האיש ובבחירתו');
  chk(A.indexOf(sq('בעניינים התלויים'))<0,'עד עשיריות: אין כתיב מלא');
  // heterCheck חי ומזהה שאילת עצה
  const out=w.eval(`(function(){
    var d=document.createElement('div'); d.id='hc-t338'; document.body.appendChild(d);
    if(typeof heterCheck!=='function') return 'אין פונקציה';
    heterCheck('מה כדאי לי לעשות האם לקנות את הבית הזה','hc-t338');
    return document.getElementById('hc-t338').innerHTML;
  })()`);
  chk(String(out).indexOf('בענינים התלוים')>=0,'heterCheck משיב בלשון הדפוס');
  const aud=w.eval('typeof runAllAudits285==="function"?runAllAudits285():"אין"');
  chk(String(aud).indexOf('נכשל')<0,'runAllAudits285 ירוק');
  console.log(f===0?'כל בדיקות שכבה 334 עברו':'נכשלו: '+f);
  process.exit(f===0?0:1);
})().catch(e=>{console.error('FATAL',e);process.exit(1);});
