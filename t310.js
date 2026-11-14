// שכבה 310: rem בגיליון הראשי, th scope אוטומטי, כותרת רצה להדפסה
const {JSDOM}=require('jsdom');const fs=require('fs');
const src=fs.readFileSync('/home/claude/goralot_v24.html','utf8');
const dom=new JSDOM(src,{runScripts:'dangerously',pretendToBeVisual:true,url:'https://x.local/'});
const w=dom.window; w.alert=()=>{}; w.print=()=>{};
(async()=>{
  await new Promise(r=>setTimeout(r,3000));
  let f=0; const d=w.document;
  const chk=(ok,m)=>{console.log((ok?'  OK ':'  !! ')+m);if(!ok)f++;};

  chk(w.eval('APP_BUILD_INFO.layer')>=310,'APP_BUILD_INFO.layer >= 310');

  // 1. rem: הגיליון הראשי בלי font-size בפיקסלים, והבסיס 0.8125rem (=13px)
  const a=src.indexOf('<style>'), b=src.indexOf('</style>');
  const blk=src.slice(a,b);
  chk(!/font-size:\d+(?:\.\d+)?px/.test(blk),'אפס font-size ב-px בגיליון הראשי');
  chk(/body\{[^}]*font-size:0\.8125rem/.test(blk),'בסיס הגוף 0.8125rem (13px בברירת מחדל)');
  chk((blk.match(/font-size:[\d.]+rem/g)||[]).length>=43,'כל 43 ההצהרות הומרו');

  // 2. th scope על הטבלאות הסטטיות
  const noScope=[...d.querySelectorAll('th')].filter(th=>!th.getAttribute('scope')).length;
  chk(noScope===0,'כל th סטטי קיבל scope ('+d.querySelectorAll('th[scope]').length+')');
  chk(d.querySelectorAll('th[scope="col"]').length>0,'יש scope=col');

  // 3. th דינמי: בניית דוח ובדיקה שהמשגיח תפס גם אותו
  d.getElementById('qtext').value='האם אצליח';
  for(let t=0;t<12;t++){ w.eval('randomMothers()'); if(w.eval('lastAll&&lastAll.length')===16) break; }
  await new Promise(r=>setTimeout(r,1600)); // דוח + 250ms debounce של המשגיח
  w.eval('thScope310()'); // גם קריאה ישירה - המשגיח הוא נוחות, הפונקציה היא החוזה
  const rptTh=[...d.querySelectorAll('#report-content th, .rpt-section th')];
  chk(rptTh.length>0&&rptTh.every(th=>th.getAttribute('scope')),'גם th בדוח הדינמי עם scope ('+rptTh.length+')');
  // שורה שה-th הראשון בה הוא בגוף טבלה -> scope=row
  const rowTh=[...d.querySelectorAll('tbody tr > th:first-child')].filter(th=>!th.closest('thead'));
  chk(rowTh.length===0||rowTh.every(th=>th.getAttribute('scope')==='row'),'th פותח-שורה מקבל scope=row');

  // 4. כותרת ההדפסה: קיימת, מוסתרת במסך, מתמלאת ב-beforeprint
  const ph=d.getElementById('print-hdr-310');
  chk(!!ph,'אלמנט הכותרת הרצה קיים');
  chk(/#print-hdr-310\{display:none\}/.test(src),'מוסתר במסך');
  chk(/@media print\{[^}]*\}#?/.test(src)&&/#print-hdr-310\{display:block!important;position:fixed/.test(src),'מוצג ומוצמד בהדפסה');
  w.eval('printHdr310()');
  chk(/גורל החול/.test(ph.textContent)&&/שכבה 3\d\d/.test(ph.textContent),'הכותרת נושאת שם ושכבה');
  chk(/האם אצליח/.test(ph.textContent),'והשאלה הפעילה');
  chk(/הודפס/.test(ph.textContent),'ורגע ההדפסה');

  console.log(f===0?'כל בדיקות שכבה 310 עברו':'נכשלו: '+f);
  process.exit(f===0?0:1);
})().catch(e=>{console.error('FATAL',e);process.exit(1);});
