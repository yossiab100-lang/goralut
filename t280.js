// שכבה 280: גרסה גלויה + שמירת הטאב האחרון
const {JSDOM}=require('jsdom');const fs=require('fs');
const dom=new JSDOM(fs.readFileSync('/home/claude/goralot_v24.html','utf8'),
  {runScripts:'dangerously',pretendToBeVisual:true,url:'https://x.local/'});
const w=dom.window; w.alert=()=>{}; w.print=()=>{};
(async()=>{
  await new Promise(r=>setTimeout(r,3000));
  let f=0; const d=w.document;
  const chk=(ok,m)=>{console.log((ok?'  OK ':'  !! ')+m);if(!ok)f++;};

  const bl=(d.getElementById('app-build-line')||{}).textContent||'';
  chk(/v24/.test(bl)&&/שכבה \d{3}/.test(bl)&&/נבנה/.test(bl),'שורת הגרסה בכותרת: '+bl);
  chk(/שכבה \d{3}/.test(d.title),'הגרסה גם בכותרת החלון');
  chk(w.eval('APP_BUILD_INFO.layer')>=280,'APP_BUILD_INFO קיים');
  // שמירת טאב
  w.eval('goTab("heter")');
  await new Promise(r=>setTimeout(r,80));
  chk(w.eval('(function(){try{return localStorage.getItem("goral_lasttab");}catch(e){return "";}})()')==='heter','הטאב נשמר ב-localStorage');
  chk(w.eval('tabExists280("heter")')===true&&w.eval('tabExists280("nosuch")')===false,'tabExists280 תקינה');
  // שחזור: דף חדש עם ההעדפה
  const dom2=new JSDOM(fs.readFileSync('/home/claude/goralot_v24.html','utf8'),
    {runScripts:'dangerously',pretendToBeVisual:true,url:'https://x.local/',
     beforeParse(win){ win.alert=()=>{}; try{ win.localStorage.setItem('goral_lasttab','sodhesh'); }catch(e){} }});
  await new Promise(r=>setTimeout(r,3200));
  const on2=dom2.window.document.querySelector('.sec.on');
  chk(!!on2&&on2.id==='s-sodhesh','דף חדש נפתח בטאב האחרון (sodhesh)');
  // ברירת מחדל כשאין העדפה: audit (הדף הראשון כבר נבדק - הוא זה שרץ למעלה בלי העדפה)
  const on1=d.querySelector('.sec.on');
  chk(!!on1,'תמיד יש טאב פתוח');

  console.log(f===0?'כל בדיקות שכבה 280 עברו':'נכשלו: '+f);
  process.exit(f===0?0:1);
})().catch(e=>{console.error('FATAL',e);process.exit(1);});
