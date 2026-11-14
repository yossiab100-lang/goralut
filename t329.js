// שכבה 325: גורל מעוברת [129] - עד שני לנוסח א' ומחלוקת דפוסים מוצגת בנוסח ב'
// (ילקוט הגורלות עמ' י"ט, אומת מתצלום: נוסח ג' = אותה נוסחה; נוסח א' = קוטביות הפוכה)
const {JSDOM}=require('jsdom');const fs=require('fs');
const dom=new JSDOM(fs.readFileSync('/home/claude/goralot_v24.html','utf8'),
  {runScripts:'dangerously',pretendToBeVisual:true,url:'https://x.local/'});
const w=dom.window; w.alert=()=>{}; w.print=()=>{};
const sq=t=>String(t).replace(/[֑-ׇ]/g,'').replace(/[^א-ת]/g,'');
(async()=>{
  await new Promise(r=>setTimeout(r,3000));
  let f=0;
  const chk=(ok,m)=>{console.log((ok?'  OK ':'  !! ')+m);if(!ok)f++;};
  chk(w.eval('APP_BUILD_INFO.layer')>=325,'layer >= 325');
  const M=JSON.parse(w.eval('JSON.stringify(MEUB129)'));
  chk(M.length===2,'שתי רשומות מעוברת 129');
  chk(!!M[0].witness&&M[0].witness.indexOf('ילקוט הגורלות עמ׳ י״ט')>=0,'נוסח א׳ נושא עד שני (ילקוט י״ט)');
  chk(!!M[1].dispute&&M[1].dispute.indexOf('הפוך')>=0,'נוסח ב׳ נושא מחלוקת דפוסים');
  // הערכים לא שונו: המחלוקת מוצגת, לא מוכרעת
  chk(JSON.stringify(M[0].male)==='[2,4,6,8,10,12]'&&JSON.stringify(M[1].male)==='[1,2,3,7,8]','שיורי הזכר לא שונו');
  // לשון הילקוט אכן בדפוס (OCR עמ' 19)
  const Y=sq(fs.readFileSync('/home/claude/srcs/yalkut_goralot_ocr.txt','utf8'));
  chk(Y.indexOf(sq('ובס כ"י מאשור מצאתי כתוב באופן אחר'))>=0||Y.indexOf(sq('מאשור מצאתי כתוב באופן אחר'))>=0,'לשון נוסח ג׳ בדפוס הילקוט');
  chk(Y.indexOf(sq('חשוב שמה ושם בעלה ושם החודש שתלד בו והשליכם ט'))>=0,'לשון נוסח א׳ בדפוס הילקוט');
  // התוצאה מזרימה את השדות לפלט
  const r=JSON.parse(w.eval('JSON.stringify(meub129Lot("דוד","שרה","ניסן","a"))'));
  chk(!!r&&!!r.witness,'meub129Lot מחזיר את העד (נוסח a)');
  const r2=JSON.parse(w.eval('JSON.stringify(meub129Lot("דוד","שרה","ניסן","b"))'));
  chk(!!r2&&!!r2.dispute,'meub129Lot מחזיר את המחלוקת (נוסח b)');
  const aud=w.eval('typeof runAllAudits285==="function"?runAllAudits285():"אין"');
  chk(String(aud).indexOf('נכשל')<0,'runAllAudits285 ירוק');
  console.log(f===0?'כל בדיקות שכבה 325 עברו':'נכשלו: '+f);
  process.exit(f===0?0:1);
})().catch(e=>{console.error('FATAL',e);process.exit(1);});
