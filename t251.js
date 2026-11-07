// שכבה 251: בדיקת תיקון OCR בתצוגת BIUR585
// וידוא ש-ocrUnglue מופעל בהצגה הנגלית של ביאור הצורות (עמ' 585-588)
const {JSDOM}=require('jsdom');const fs=require('fs');
const dom=new JSDOM(fs.readFileSync('/home/claude/goralot_v24.html','utf8'),
  {runScripts:'dangerously',pretendToBeVisual:true,url:'https://x.local/'});
const w=dom.window; w.alert=()=>{}; w.print=()=>{};
(async()=>{
  await new Promise(r=>setTimeout(r,2200));
  let f=0;
  const chk=(ok,m)=>{console.log((ok?'  OK ':'  !! ')+m);if(!ok)f++;};

  // ocrUnglue קיים
  chk(w.eval('typeof ocrUnglue==="function"'), 'ocrUnglue קיים');

  // BIUR585 קיים ויש לו 16 שורות
  const n585=w.eval('typeof BIUR585!=="undefined"?BIUR585.length:0');
  chk(n585>=16, 'BIUR585: 16 שורות לפחות (' + n585 + ')');

  // הצורה הדבוקה הידועה: "כשהולכתביושר" — קיימת ב-BIUR585
  const rawTxt=w.eval('(function(){ var r=BIUR585.find(function(x){return x.txt.indexOf("כשהולכתביושר")>=0;}); return r?r.txt:""; })()');
  chk(rawTxt.length>0, 'הטקסט הגולמי מכיל כשהולכתביושר (כפי שסרוק): "' + rawTxt.slice(0,30) + '"');

  // ocrUnglue מפרידה אותו
  const fixed=w.eval('(function(){ var r=BIUR585.find(function(x){return x.txt.indexOf("כשהולכתביושר")>=0;}); return r?(typeof ocrUnglue==="function"?ocrUnglue(r.txt):r.txt):""; })()');
  chk(fixed.indexOf('כשהולכת ביושר')>=0, 'ocrUnglue: כשהולכת ביושר מופרדת: "' + fixed.slice(0,35) + '"');
  chk(fixed.indexOf('כשהולכתביושר')<0, 'ocrUnglue: הצורה הדבוקה לא נשארת בתוצאה');

  // "מכוכבצדק" בנשוא ראש (נסרק כך, אמור להיות "מכוכב צדק")
  const nRaw=w.eval('(function(){ var r=BIUR585.find(function(x){return x.txt.indexOf("מכוכבצדק")>=0;}); return r?r.txt:""; })()');
  chk(nRaw.length>0, 'הטקסט הגולמי מכיל מכוכבצדק');

  const nFix=w.eval('(function(){ var r=BIUR585.find(function(x){return x.txt.indexOf("מכוכבצדק")>=0;}); return r?(typeof ocrUnglue==="function"?ocrUnglue(r.txt):r.txt):""; })()');
  chk(nFix.indexOf('מכוכב צדק')>=0, 'ocrUnglue: מכוכב צדק מופרדת: "' + nFix.slice(0,35) + '"');

  // ocrUngluedAudit עובר
  const audt=w.eval('(typeof ocrUngluedAudit==="function")?ocrUngluedAudit():{ok:false,verdict:"לא נמצאה"}');
  chk(audt.ok, 'ocrUngluedAudit: ' + (audt.verdict||''));

  // OCR_GLUED לפחות 20 זוגות
  const ng=w.eval('typeof OCR_GLUED!=="undefined"?OCR_GLUED.length:0');
  chk(ng>=20, 'OCR_GLUED: לפחות 20 זוגות (' + ng + ')');

  console.log('כשלים: ' + f);
  process.exit(f?1:0);
})();
