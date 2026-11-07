// שכבה 291: דחיית המילויים הכבדים לרגע פנוי + גיבוי on-demand ב-showTab
const {JSDOM}=require('jsdom');const fs=require('fs');
const SRC=fs.readFileSync('/home/claude/goralot_v24.html','utf8');
const dom=new JSDOM(SRC,{runScripts:'dangerously',pretendToBeVisual:true,url:'https://x.local/'});
const w=dom.window; w.alert=()=>{}; w.print=()=>{};
(async()=>{
  await new Promise(r=>setTimeout(r,3000));
  let f=0; const d=w.document;
  const chk=(ok,m)=>{console.log((ok?'  OK ':'  !! ')+m);if(!ok)f++;};

  chk(w.eval('APP_BUILD_INFO.layer')===291,'APP_BUILD_INFO.layer = 291');

  // 1. בלי rIC (jsdom) הגיבוי setTimeout מילא הכל - וה-reg עודכן ל-true
  const F1=w.eval('window.TAB_FILL')||{}, F2=w.eval('window.TAB_FILL2')||{};
  chk(F1.figs===true&&F1.houses===true&&F1.ftable===true,'הנדחים של tabFillAll הושלמו (figs/houses/ftable=true)');
  chk(F2.lotsFull===true,'lotsFull הושלם');
  const pend=w.eval('Object.keys(PENDING_FILL291).filter(function(k){return !PENDING_FILL291[k].done;}).length');
  chk(pend===0,'אין מילויים ממתינים אחרי הטעינה (pend='+pend+')');

  // 2. התוכן באמת בדף (התיבות שנוספו קיימות)
  chk(!!d.getElementById('s-figs-filled'),'תיבת s-figs-filled קיימת');
  chk(!!d.getElementById('s-houses-filled'),'תיבת s-houses-filled קיימת');
  chk(!!d.getElementById('s-ohg-lots-filled-lots'),'הכרטיס המאוחד של הגורלות קיים');

  // 3. אין כפל: הרצה חוזרת של runFill291 לא מוסיפה תיבה שנייה
  w.eval('runFill291("figs")');
  const nf=d.querySelectorAll('#s-figs-filled').length;
  chk(nf===1,'דגל done מונע מילוי כפול (תיבות figs: '+nf+')');

  // 4. hourSyncAudit263 עדיין רץ אוטומטית (דרך idle291)
  chk(w.eval('!!window.__hourSync263')===true,'בדיקת סנכרון השעות רצה אוטומטית');

  // 5. on-demand: דף שני שבו rIC "קיים" אבל לעולם לא יורה - showTab ממלא בכניסה
  const dom2=new JSDOM(SRC,{runScripts:'dangerously',pretendToBeVisual:true,url:'https://x.local/',
    beforeParse(win){ win.alert=()=>{}; win.requestIdleCallback=function(){ /* never fires */ }; }});
  await new Promise(r=>setTimeout(r,3200));
  const d2=dom2.window.document;
  chk(!d2.getElementById('s-figs-filled'),'כש-rIC לא יורה - הפאנל עדיין ריק (הדחייה אמיתית)');
  const pend2=dom2.window.eval('Object.keys(PENDING_FILL291).filter(function(k){return !PENDING_FILL291[k].done;}).length');
  chk(pend2>=4,'ארבעת הנדחים ממתינים ('+pend2+')');
  dom2.window.eval('showTab("figs")');
  chk(!!d2.getElementById('s-figs-filled'),'כניסה לטאב ממלאת on-demand');
  chk(dom2.window.eval('window.TAB_FILL.figs')===true,'וה-reg עודכן ל-true');
  chk(!d2.getElementById('s-houses-filled'),'טאב שלא נפתח נשאר נדחה (אין מילוי מיותר)');

  console.log(f===0?'כל בדיקות שכבה 291 עברו':'נכשלו: '+f);
  process.exit(f===0?0:1);
})().catch(e=>{console.error('FATAL',e);process.exit(1);});
