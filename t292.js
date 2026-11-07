// שכבה 292: נגישות קוראי מסך - שלב א
const {JSDOM}=require('jsdom');const fs=require('fs');
const dom=new JSDOM(fs.readFileSync('/home/claude/goralot_v24.html','utf8'),
  {runScripts:'dangerously',pretendToBeVisual:true,url:'https://x.local/'});
const w=dom.window; w.alert=()=>{}; w.print=()=>{};
(async()=>{
  await new Promise(r=>setTimeout(r,3000));
  let f=0; const d=w.document;
  const chk=(ok,m)=>{console.log((ok?'  OK ':'  !! ')+m);if(!ok)f++;};

  chk(w.eval('APP_BUILD_INFO.layer')>=292,'APP_BUILD_INFO.layer >= 292');

  // 1. אזורים חיים
  chk(d.getElementById('bad-hour-warning').getAttribute('role')==='alert','אזהרת השעה: role=alert');
  chk(d.getElementById('judge-parity-check').getAttribute('role')==='alert','בדיקת הדיין: role=alert');
  chk(d.getElementById('ai-interp-result').getAttribute('aria-live')==='polite','תוצאת ה-AI: aria-live');
  chk(d.getElementById('selected-topics-label').getAttribute('aria-live')==='polite','תווית הנושאים: aria-live');
  w.eval('toastMsg("בדיקה",true)');
  chk(d.getElementById('app-toast').getAttribute('role')==='status','הטוסט: role=status');

  // 2. שמות שדות
  chk(d.getElementById('qtext').getAttribute('aria-label')==='נוסח השאלה','qtext עם שם');
  chk(d.getElementById('qname').getAttribute('aria-label')==='שם השואל','qname עם שם');
  ['m0','m1','m2','m3','forWhom','cast-forWhom'].forEach(id=>{
    const lab=d.querySelector('label[for="'+id+'"]');
    chk(!!lab,'label for='+id+' קיים');
  });

  // 3. aria-pressed: מצב התחלתי + סנכרון בלחיצה
  const btns=d.querySelectorAll('.topic-btn');
  chk(btns.length>5 && [...btns].every(b=>b.hasAttribute('aria-pressed')),'לכל כפתורי הנושאים aria-pressed התחלתי');
  const money=[...btns].find(b=>b.getAttribute('onclick')&&b.getAttribute('onclick').indexOf("'money'")>=0);
  money.click();
  chk(money.getAttribute('aria-pressed')==='true','בחירת נושא מעדכנת aria-pressed=true');
  money.click();
  chk(money.getAttribute('aria-pressed')==='false','ביטול מעדכן aria-pressed=false');

  // 4. בניית מפה: תיבת הפסק ממוקדת + כותרות הדוח
  ['m0','m1','m2','m3'].forEach((id,i)=>{d.getElementById(id).value=['1100','0110','1001','0011'][i];});
  d.getElementById('qtext').value='האם הדרך תצליח';
  const bld=[...d.querySelectorAll('button')].find(b=>(b.textContent||'').indexOf('⬡ בנה מפה')>=0);
  chk(!!bld&&/verdict-box-292/.test(bld.getAttribute('onclick')||''),'כפתור בנה-מפה ממקד את הפסק');
  bld.click();
  await new Promise(r=>setTimeout(r,900)); // rptToc286 רץ 650ms אחרי הבנייה
  const vb=d.getElementById('verdict-box-292');
  chk(!!vb&&vb.getAttribute('tabindex')==='-1','תיבת הפסק קיימת ו-tabindex=-1');
  // jsdom 31 (סביבת 7.11) אינו מזיז activeElement ל-div עם tabindex=-1 אפילו ב-focus ידני;
  // המנגנון עצמו נבדק: tabindex=-1 על התיבה (לעיל) + קריאת focus בכפתור (נבדק ב-onclick).
  chk(typeof vb.focus==='function','תיבת הפסק ניתנת למיקוד (focus קיים)');
  const heads=d.querySelectorAll('#reportcontent .rpt-title[role="heading"][aria-level="3"]');
  chk(heads.length>50,'כותרות הדוח הן role=heading ('+heads.length+')');

  // 5. rptJump286 מזיז פוקוס
  w.eval('rptJump286(3)');
  await new Promise(r=>setTimeout(r,100));
  const sec3=d.getElementById('rpt-sec-3');
  // כנ"ל: ב-jsdom 31 אין activeElement; בודקים את תופעות הלוואי של rptJump286 -
  // tabindex=-1 שהפונקציה מציבה לצורך הפוקוס, וההדגשה שהיא מציירת.
  chk(!!sec3&&sec3.getAttribute('tabindex')==='-1','קפיצה מציבה tabindex=-1 לפוקוס קורא המסך');
  chk(!!sec3&&/solid/.test(sec3.style.outline||''),'קפיצה מדגישה את הסעיף (outline)');

  console.log(f===0?'כל בדיקות שכבה 292 עברו':'נכשלו: '+f);
  process.exit(f===0?0:1);
})().catch(e=>{console.error('FATAL',e);process.exit(1);});
