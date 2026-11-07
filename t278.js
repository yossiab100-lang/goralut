// שכבה 278: שער ההיתר [ווארשא תרס"ד - מבוא, רשימת השאלות, דבר הלכה]
const {JSDOM}=require('jsdom');const fs=require('fs');
const dom=new JSDOM(fs.readFileSync('/home/claude/goralot_v24.html','utf8'),
  {runScripts:'dangerously',pretendToBeVisual:true,url:'https://x.local/'});
const w=dom.window; w.alert=()=>{}; w.print=()=>{};
(async()=>{
  await new Promise(r=>setTimeout(r,3000));
  let f=0; const d=w.document;
  const chk=(ok,m)=>{console.log((ok?'  OK ':'  !! ')+m);if(!ok)f++;};

  chk(w.eval('HETER_PERMITTED.length')===20,'כ׳ שאלות מותרות בדיוק');
  chk(w.eval('HETER_PERMITTED[0]').indexOf('האקנה')===0&&w.eval('HETER_PERMITTED[19]').indexOf('להתחבר')>=0,'ראשונה האקנה, אחרונה להתחבר - כסדר הקונטרס');
  // הרשימה נבנית בטעינה
  const ol=d.getElementById('heter-perm-list');
  chk(ol&&ol.children.length===20,'רשימת ההיתר נבנתה בדף');
  // שאלת עצה מותרת
  w.eval('heterCheck("האם לקנות את הדירה הזאת","heter-check-out")');
  let o=d.getElementById('heter-check-out').textContent;
  chk(/שאילת עצה/.test(o)&&/תפילה תחילה/.test(o),'שאלת קנייה ← עצה מותרת + תנאים');
  // שאלת עתידות אסורה
  w.eval('heterCheck("האם יהיה גשם השנה","heter-check-out")');
  o=d.getElementById('heter-check-out').textContent;
  chk(/אין שואלים עליו/.test(o)&&/היהיה גשם/.test(o),'שאלת גשם ← אסורה לפי המבוא');
  // חולה - מחלוקת מסורות
  w.eval('heterCheck("האם יחיה החולה","heter-check-out")');
  o=d.getElementById('heter-check-out').textContent;
  chk(/מחלוקת מסורות/.test(o)&&/גורל החולים/.test(o),'שאלת חולה ← אסורה + מחלוקת המסורות מוצגת');
  // קלט קצר לא שובר
  w.eval('heterCheck("אב","heter-check-out")');
  chk(d.getElementById('heter-check-out').innerHTML==='','קלט קצר - ריק ולא שבירה');
  // רמז חי ליד שדה השאלה
  const q=d.getElementById('qtext');
  q.value='האם יהיה לי עושר';
  q.dispatchEvent(new w.Event('input',{bubbles:true}));
  o=d.getElementById('heter-hint').textContent;
  chk(/עושר/.test(o)&&/אין שואלים עליו/.test(o),'הרמז החי מתחת לשדה השאלה פועל');
  // טאב, סקשן, פרומפט
  chk(w.eval('GROUPS.some(g=>(g.tabs||[]).some(t=>t[0]==="heter"))'),'טאב שער ההיתר ב-GROUPS');
  const sec=(d.getElementById('s-heter')||{}).textContent||'';
  chk(/ווארשא תרס״ד/.test(sec)&&/פעם אחת בלבד/.test(sec)&&/התניה מראש/.test(sec),'הסקשן: מקור, פעם אחת, התניה');
  const src=fs.readFileSync('/home/claude/goralot_v24.html','utf8');
  chk(/שער ההיתר \[ווארשא תרס״ד\]: מותר רק דרך שאילת עצה/.test(src),'שער ההיתר בחלק 0 של הפרומפט');
  chk(/מחלוקת מסורות גלויה מול גורל החולים/.test(src),'מחלוקת החולה נקובה בפרומפט');

  console.log(f===0?'כל בדיקות שכבה 278 עברו':'נכשלו: '+f);
  process.exit(f===0?0:1);
})().catch(e=>{console.error('FATAL',e);process.exit(1);});
