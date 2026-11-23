// שכבה 330: משפחות פולק מול עד הסריקה (polak_scan.txt) - עשיריות 36, שעות, תאימות, מתושלח, כדורי
const {JSDOM}=require('jsdom');const fs=require('fs');
const dom=new JSDOM(fs.readFileSync('/home/claude/goralot_v24.html','utf8'),
  {runScripts:'dangerously',pretendToBeVisual:true,url:'https://x.local/'});
const w=dom.window; w.alert=()=>{}; w.print=()=>{};
const sq=t=>String(t).replace(/[֑-ׇ]/g,'').replace(/[^א-ת]/g,'');
(async()=>{
  await new Promise(r=>setTimeout(r,3000));
  let f=0;
  const chk=(ok,m)=>{console.log((ok?'  OK ':'  !! ')+m);if(!ok)f++;};
  chk(w.eval('APP_BUILD_INFO.layer')>=330,'layer >= 330');
  const P=fs.readFileSync('/home/claude/srcs/polak_scan.txt','utf8');
  const PQ=sq(P);
  const src=fs.readFileSync('/home/claude/goralot_v24.html','utf8');
  // 1. עשיריות 36: כל 36 התאים זהים לסריקה
  const A36=JSON.parse(w.eval('JSON.stringify(ACHAI36)'));
  let all36=A36.length===9;
  A36.forEach(row=>row.forEach(cell=>{ if(PQ.indexOf(sq(cell))<0) all36=false; }));
  chk(all36,'עשיריות 36: כל 36 התשובות מופיעות בסריקה כלשונן');
  // 2. לוחות השעות: 14 שורות HT זהות לסריקה (עד שלישי לליל ו/ליל שבת)
  const HT=JSON.parse(w.eval('JSON.stringify(HT)'));
  const N={'שבתי':'שבתאי','נגה':'נוגה','שבת':'שבתאי'};
  const lines=P.split('\n').map(x=>x.trim());
  const polRows=[];
  for(const ln of lines){
    const ws=ln.split(/\s+/).map(x=>N[x]||x);
    const pls=ws.filter(x=>['שבתאי','צדק','מאדים','חמה','נוגה','כוכב','לבנה'].includes(x));
    if(pls.length>=12) polRows.push(pls.slice(0,12).join(','));
  }
  let htOk=0;
  HT.forEach(r=>{ if(polRows.includes(r.h.join(','))) htOk++; });
  chk(htOk===14,'לוחות השעות: 14/14 שורות HT נמצאות בסריקת פולק (בפועל: '+htOk+')');
  // 3. שעות טובות: רשימת יום א ורשימת ליל ו כספרות הסריקה
  const GH=JSON.parse(w.eval('JSON.stringify(GOOD_HOURS)'));
  chk(JSON.stringify(GH[0].day)==='[1,2,4,6,8,9,11]','יום א טובות: 1-2-4-6-8-9-11');
  chk(JSON.stringify(GH[5].night)==='[1,3,5,6,8,10,12]','ליל ו טובות: 1-3-5-6-8-10-12');
  chk(P.indexOf('יום א: 1-2-4-6-8-9-11')>=0,'רשימת יום א בסריקה');
  chk(P.indexOf('ליל ו: 1-3-5-6-8-10-12')>=0,'רשימת ליל ו בסריקה');
  // 4. תאימות מזלות (עודכן בשכבה 333: הפילוח הנכון 2-1-2-2-4; t337 נועל את המבנה)
  const C=JSON.parse(w.eval('JSON.stringify(COMPAT)'));
  chk(C['טלה'].love.includes('אריה')&&C['טלה'].hate[0]==='מאזנים','טלה: אוהב אריה, שונא מאזנים');
  chk(PQ.indexOf(sq('סרטן גדי מאזניים תאומים דלי אריה קשת שור בתולה עקרב דגים'))>=0,'שורת טלה בסריקה');
  // 5. מתושלח: שורה 9 נושאת את סיפת הדפוס, זל"ז נשמר
  chk(src.indexOf('לא ישאנה ואם ישאנה קטטה תהיה בהם! ואם יצליחו - יהיה הצלחה! [נ"א: יתגרשו בסוף]')>=0,'מתושלח 9: הסיפא שבדפוס');
  chk(src.indexOf('יאהבו זל"ז באהבה ואחוה ופרנסתם בדוחק</td>')>=0,'מתושלח 4: זל"ז כקיצור הדפוס');
  chk(PQ.indexOf(sq('לא ישאנה ואם ישאנה קטטה תהיה בהם! ואם יצליחו'))>=0,'סיפת שורה 9 בסריקה');
  // 6. כדורי: הסיפא [ולא יפגישם מלכתחילה]
  chk(src.indexOf('בתחי\' אהבה ואח"כ יתגרשו [ולא יפגישם מלכתחילה]')>=0,'כדורי: בתחי\' + הסיפא שבדפוס');
  chk(PQ.indexOf(sq('בתחי\' אהבה ואח"כ יתגרשו ]ולא יפגישם מלכתחילה['))>=0,'סיפת כדורי בסריקה');
  const aud=w.eval('typeof runAllAudits285==="function"?runAllAudits285():"אין"');
  chk(String(aud).indexOf('נכשל')<0,'runAllAudits285 ירוק');
  const gha=w.eval('typeof goodHoursAudit==="function"?goodHoursAudit().ok:"אין"');
  chk(gha===true,'goodHoursAudit: חשבון 56/112/168 סוגר');
  console.log(f===0?'כל בדיקות שכבה 330 עברו':'נכשלו: '+f);
  process.exit(f===0?0:1);
})().catch(e=>{console.error('FATAL',e);process.exit(1);});
