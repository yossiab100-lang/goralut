// שכבות 322-323: לוח האצבע בל"ב נתיבות + צורה אחת בשלוש מסורות בדוח הראשי
const {JSDOM}=require('jsdom');const fs=require('fs');
const dom=new JSDOM(fs.readFileSync('/home/claude/goralot_v24.html','utf8'),
  {runScripts:'dangerously',pretendToBeVisual:true,url:'https://x.local/'});
const w=dom.window; w.alert=()=>{}; w.print=()=>{};
(async()=>{
  await new Promise(r=>setTimeout(r,3000));
  let f=0; const d=w.document;
  const chk=(ok,m)=>{console.log((ok?'  OK ':'  !! ')+m);if(!ok)f++;};
  chk(w.eval('APP_BUILD_INFO.layer')>=323,'layer >= 323');

  // 322: לוח האצבע
  w.eval('lbNetFill()');
  const bd=d.getElementById('lb-board');
  chk(!!bd,'לוח האצבע קיים');
  chk(bd.querySelectorAll('button').length===32,'ל"ב תאים בלוח');
  chk(bd.querySelectorAll('button')[31].textContent.indexOf('לב')>=0,'התא האחרון ל"ב');
  // לחיצה על תא יא (אינדקס 10) בוחרת ופותרת
  bd.querySelectorAll('button')[10].click();
  await new Promise(r=>setTimeout(r,120));
  chk((d.getElementById('lb-sel')||{}).value==='11','לחיצת תא מעדכנת את הבורר');
  chk(/לוט/.test(d.getElementById('lbnet-out').innerHTML),'והתשובה (מזל לוט) מוצגת');
  const html=fs.readFileSync('/home/claude/goralot_v24.html','utf8');
  chk(html.indexOf('סידור התאים שלהלן הוא א׳-ל״ב כסדרן, קביעת מערכת')>=0,'סידור הלוח מסומן ⚙ ומבוקש צילום');
  chk(html.indexOf('עצימת עיניים והנחת אצבע')>=0,'מצב עצימת עיניים כדרך הספר');

  // 323: הבלוק בדוח הראשי - הטלה עם שעה נעוצה (כלל הכשרות תלוי שעה)
  d.getElementById('qtext').value='האם אצליח בדרכי';
  const dd=d.getElementById('dt-date'), tt=d.getElementById('dt-time');
  if(dd) dd.value='2026-10-20'; if(tt) tt.value='13:00';
  let ok=false, out='';
  for(let t=0;t<12&&!ok;t++){
    w.eval('randomMothers()');
    await new Promise(r=>setTimeout(r,250));
    out=(d.getElementById('reportcontent')||{}).innerHTML||'';
    if(out.indexOf('שלוש מסורות זו לצד זו')>=0){ok=true;break;}
    const halt=(d.getElementById('judgeint')||{}).textContent||'';
    if(!/אין הטעה טובה|אינה מורה|גורל פסול/.test(halt)) break;
  }
  chk(ok,'הדוח נושא את בלוק שלוש המסורות (האם הראשונה)');
  chk(out.indexOf('בשורת גורל החול לראב״ע')>=0,'בשורת ראב״ע בדוח');
  chk(out.indexOf('נוסח זינאתי')>=0,'נוסח זינאתי בדוח');
  chk(out.indexOf('אינן נכנסות לשקלול')>=0,'מסומן: ידע נלווה, לא שקלול');
  // הצורה בבלוק היא אכן האם הראשונה
  const b1=w.eval('lastAll&&lastAll[0]');
  const nm=w.eval('FIGMAP['+JSON.stringify(b1)+'].n');
  chk(out.indexOf('שלוש מסורות זו לצד זו: '+nm)>=0,'הצורה בבלוק = האם הראשונה ('+nm+')');

  const aud=w.eval('typeof runAllAudits285==="function"?runAllAudits285():"אין"');
  chk(String(aud).indexOf('נכשל')<0,'runAllAudits285 ירוק');
  console.log(f===0?'כל בדיקות שכבות 322-323 עברו':'נכשלו: '+f);
  process.exit(f===0?0:1);
})().catch(e=>{console.error('FATAL',e);process.exit(1);});
