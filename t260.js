// שכבה 260: תיקוני סריקת האימות של שאלה 17 (הכרעת המשתמש 26.10.2026)
// א. כלל הראב"ד: ההפניה תוקנה לדף י"ז עם לשון הדפוס שאומתה
// ב. מחלוקת מדרג היתדות נוספה לרשם המחלוקות הידועות
const {JSDOM}=require('jsdom');const fs=require('fs');
const dom=new JSDOM(fs.readFileSync('/home/claude/goralot_v24.html','utf8'),
  {runScripts:'dangerously',pretendToBeVisual:true,url:'https://x.local/'});
const w=dom.window; w.alert=()=>{}; w.print=()=>{};
(async()=>{
  await new Promise(r=>setTimeout(r,2400));
  let f=0;
  const chk=(ok,m)=>{console.log((ok?'  OK ':'  !! ')+m);if(!ok)f++;};
  const src=fs.readFileSync('/home/claude/goralot_v24.html','utf8');

  // א. אין עוד ייחוס הנוסח "תגלה לך האחרית" לדף ז'
  chk(!/דף ז׳: "ואם תשאל לצורה ט״ז/.test(src),'הייחוס השגוי לדף ז׳ הוסר מכל המקומות');
  // לשון הדפוס שאומתה נוכחת
  const q17=/ומאלו החמשה צורות שהם הד׳, והי״ג, הט״ו, והי״ו ובית השאלה מהם תמצא כל המשפט וצדק/;
  const cnt=(src.match(new RegExp(q17.source,'g'))||[]).length;
  chk(cnt>=3,'לשון הדפוס של חמש צורות ההכרעה [דף י״ז] נוכחת ('+cnt+' מקומות)');
  chk(/לזמן רחוק ובטורח גדול/.test(src),'כלל הצורה הנגזרת ("נשארת היא בטוב, אבל... לזמן רחוק ובטורח גדול") מצוטט');
  chk(/לשון הסיכומים/.test(src)&&/תגלה לך האחרית/.test(src),'הנוסח הישן נמסר כלשון הסיכומים ולא נמחק');
  // "דבר סוף" של דף ז' נשאר (הוא כן בדפוס)
  chk(/בית ד׳ "דבר סוף" \[יש״א ברכה דף ז׳\]/.test(src),'"דבר סוף" נשאר מיוחס לדף ז׳ (אומת שם)');

  // ב. רשם המחלוקות: ארבע, כולל מדרג היתדות
  const D=w.eval('GATE_KNOWN_DISPUTES');
  chk(D.length===4,'ארבע מחלוקות ידועות ('+D.length+')');
  const yet=D.find(d=>/מדרג אמינות היתדות/.test(d.topic));
  chk(!!yet,'מחלוקת מדרג היתדות קיימת');
  chk(yet&&/הראשון הוא יותר אמיתי מן העשירי/.test(yet.b.says),'לשון יש״א ברכה דף י״ז מצוטטת');
  chk(yet&&/התקיף מכולם יתד היו״ד/.test(yet.a.says),'לשון המרוקאי עמ׳ 245 מצוטטת');
  chk(yet&&/שום ערך לא שונה/.test(yet.note),'מתועד ששום ערך לא שונה');
  // התצוגה נבנית עם הרביעית
  const html=w.eval('gateDisputesHtml()');
  chk(/ארבע המחלוקות הידועות/.test(html),'הכותרת נוקבת "ארבע"');
  chk(/מדרג אמינות היתדות/.test(html),'המחלוקת מוצגת');

  console.log(f===0?'כל בדיקות שכבה 260 עברו':'נכשלו: '+f);
  process.exit(f===0?0:1);
})().catch(e=>{console.error('FATAL',e);process.exit(1);});
