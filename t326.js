// שכבה 321: תריסר יישורי דפוס בגורל המסעות (ציד מילים חסרות-עד + תצלומי עמ' ח-יג)
const {JSDOM}=require('jsdom');const fs=require('fs');
const dom=new JSDOM(fs.readFileSync('/home/claude/goralot_v24.html','utf8'),
  {runScripts:'dangerously',pretendToBeVisual:true,url:'https://x.local/'});
const w=dom.window; w.alert=()=>{}; w.print=()=>{};
const sq=t=>String(t).replace(/[֑-ׇ]/g,'').replace(/[^א-ת]/g,'');
(async()=>{
  await new Promise(r=>setTimeout(r,3000));
  let f=0;
  const chk=(ok,m)=>{console.log((ok?'  OK ':'  !! ')+m);if(!ok)f++;};
  chk(w.eval('APP_BUILD_INFO.layer')>=321,'layer >= 321');
  const OCR=sq(fs.readFileSync('/home/claude/srcs/yalkut_goralot_ocr.txt','utf8'));
  const M=JSON.parse(w.eval('JSON.stringify(MASAOT)'));
  const T=n=>(M.find(r=>r.n===n)||{}).txt||'';
  const fold=t=>sq(t).replace(/[עקצ]/g,'ק').replace(/[דר]/g,'ר').replace(/[וי]/g,'ו')
    .replace(/[בכ]/g,'כ').replace(/[חהת]/g,'ח').replace(/[גנ]/g,'נ').replace(/[סש]/g,'ס');
  const OCRF=fold(fs.readFileSync('/home/claude/srcs/yalkut_goralot_ocr.txt','utf8'));
  const inBoth=(n,phr,lbl)=>{
    chk(sq(T(n)).indexOf(sq(phr))>=0,n+': הרשומה נושאת "'+(lbl||phr)+'"');
    // צד הדפוס: מדויק, ואם ה-OCR שיבש אות (מצפת/תותלת) - בקיפול; ההכרעה מהתצלום מתועדת
    chk(OCR.indexOf(sq(phr))>=0||OCRF.indexOf(fold(phr))>=0,n+': "'+(lbl||phr)+'" בדפוס');
  };
  inBoth('רעמסס','אם מצפה אתה לשום דבר בדרך');
  inBoth('רעמסס','וירום ויתנשא מזלך');
  chk(T('רעמסס').indexOf('לדבר לשוב')<0,'רעמסס: הערבול "לדבר לשוב" ירד');
  inBoth('סוכות','והחזיק הרבה ביד לומדי התורה');
  inBoth('מרה','ובמעוט ההצלחה');
  chk((M.find(r=>r.n==='מרה')||{}).txt.indexOf('בהפסדות')>=0,'מרה: בהפסדות (בדפוס בהפטדות - שיבוש OCR, ההכרעה מהחילוץ השני)');
  inBoth('מדבר סין','האכילה ושתיה מתולעים');
  chk(T('רפידים').indexOf('וזה מה שהזיק לך')>=0,'רפידים: "וזה מה שהזיק לך" (אומת מתצלום עמ׳ ט)');
  inBoth('רפידים','עבר עליך חלוף טובות ברעות');
  inBoth('רפידים','כי יש בהם תוחלת נכונה');
  chk(T('רפידים').indexOf('עכר')<0&&T('רפידים').indexOf('עבר עליך')>=0,'רפידים: "עבר" (אומת מתצלום עמ׳ ט)');
  inBoth('קברות התאוה','כי צרה עתיד לבוא עליך');
  chk(T('קהלתה').indexOf('ויתרומם מזלך')>=0&&T('קהלתה').indexOf('וירתרומם')<0,'קהלתה: ויתרומם');
  chk(T('תרח').indexOf('ויתרומם מזלך')>=0&&T('תרח').indexOf('וירתרומם')<0,'תרח: ויתרומם');
  inBoth('הר שפר','הטמון בחבלי לבך');
  inBoth('הר הגדגד','כמה כבר אתה במחשבה');
  inBoth('הר הגדגד','במשאות שוא');
  chk(T('הר הגדגד').indexOf('ותשימם')<0,'הר הגדגד: מילת הסרק ירדה');
  inBoth('תחת','ברם שלט בך עין הרע');
  inBoth('תחת','איזה קמיעה וסגולה לעין הרע');
  inBoth('עלמון דבלתימה','וירום קרנך ויתנשא מזלך');
  inBoth('עלמון דבלתימה','לדעת סוף דבר על אשר נעלם ממך');
  const aud=w.eval('typeof runAllAudits285==="function"?runAllAudits285():"אין"');
  chk(String(aud).indexOf('נכשל')<0,'runAllAudits285 ירוק');
  console.log(f===0?'כל בדיקות שכבה 321 עברו':'נכשלו: '+f);
  process.exit(f===0?0:1);
})().catch(e=>{console.error('FATAL',e);process.exit(1);});
