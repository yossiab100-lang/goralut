// t139new - הכרעות י"ט תשרי (8, 10, 13, 14, 15) כבדיקות טריות מול המנוע המאומת
// (שוחזר 7.11; t138/t139 מהצרופות קדמו לתיקונים המאוחרים והוחרגו).
// מכסה: שעון החורף תמיד (15), פסק הספר ישיר רק כשנושאו הוא השאלה (8),
// ג׳ סף יוצא/קהלה/שפל ראש על י"ב הבתים פוסלים (10+14), מדרג צורת השעה (13).
const {JSDOM}=require('jsdom');const fs=require('fs');
const dom=new JSDOM(fs.readFileSync('/home/claude/goralot_v24.html','utf8'),
  {runScripts:'dangerously',pretendToBeVisual:true,url:'https://x.local/'});
const w=dom.window; w.alert=()=>{}; w.print=()=>{};
(async()=>{
  await new Promise(r=>setTimeout(r,3000));
  let f=0; const d=w.document;
  const chk=(ok,m)=>{console.log((ok?'  OK ':'  !! ')+m);if(!ok)f++;};

  // 1. הכרעה 15: שעון החורף תמיד - האודיט הפנימי עם 4 מקרי התאריך הקפואים
  const wc=JSON.parse(w.eval('JSON.stringify(winterClockAudit())'));
  chk(wc.ok===true,'שעון החורף: '+wc.verdict.slice(0,100));

  // 2. הכרעה 8: פסק הספר "ישיר" רק כשמילה מנושאו בלשון השאלה
  const bd=JSON.parse(w.eval('JSON.stringify(bookDirectRulingAudit())'));
  chk(bd.ok===true,'פסק הספר הישיר: '+String(bd.verdict||'').slice(0,100));

  // קיבוע שעה ידועה לכל ההמשך: 20.10.2026 13:00 (קיץ) -> שעת צדק בשעון החורף
  const dv=d.getElementById('dt-date'), tv=d.getElementById('dt-time');
  const sD=dv?dv.value:null, sT=tv?tv.value:null;
  if(dv) dv.value='2026-10-20'; if(tv) tv.value='13:00';
  w.eval(`window.__mk=function(m){
    var sons=[0,1,2,3].map(function(r){return m.map(function(x){return x[r];}).join('');});
    var all=m.concat(sons);
    all.push(combine(all[0],all[1]),combine(all[2],all[3]),combine(all[4],all[5]),combine(all[6],all[7]));
    all.push(combine(all[8],all[9]),combine(all[10],all[11]));
    all.push(combine(all[12],all[13]));
    all.push(combine(all[14],all[0]));
    return all;
  };
  window.__rel=function(m){
    var all=__mk(m);
    var rel=calcReliability(all);
    var ks=(rel.notes||[]).filter(function(n){return n.k==='ks';}).map(function(n){return {g:n.g,t:String(n.t)};});
    return {k:rel.status.k, ks:ks};
  };`);
  const rel=m=>JSON.parse(w.eval(`JSON.stringify(__rel(${JSON.stringify(m)}))`));

  // 3. הכרעות 10+14: ג׳ סף יוצא בי"ב הבתים פוסל, עם הציטוט מעמ׳ 236
  const A=rel(['0001','0001','0001','0001']); // בתים 1-4 סף יוצא
  const triA=A.ks.filter(n=>/^⛔ סף יוצא \d+ פעמים בי״ב הבתים/.test(n.t));
  chk(triA.length===1&&triA[0].g===false,'ג׳ סף יוצא: הערת פסילה אחת');
  chk(/נתיב אור הגנוז עמ׳ 236/.test(triA[0]?triA[0].t:''),'עם מראה המקום עמ׳ 236');
  chk(A.k==='פסולה','והמפה פסולה');

  // 4. והכלל מונה רק את י"ב הבתים: שתי הופעות בלבד - אין הערת ג׳
  const B=rel(['0001','0001','0011','0010']); // סף יוצא/קהלה/שפל ראש: 2/2/2 בי"ב
  chk(B.ks.filter(n=>/פעמים בי״ב הבתים/.test(n.t)).length===0,'2 הופעות בלבד: הכלל שותק');

  // 5. הכרעה 13, דרגה 3: צורת השעה חסרה לגמרי - פסילה
  const hrA=A.ks.filter(n=>/צורת השעה חסרה לגמרי/.test(n.t));
  chk(hrA.length===1&&hrA[0].g===false&&/צדק/.test(hrA[0].t),'צורת השעה (צדק) חסרה לגמרי: פסילה');
  chk(/יש״א ברכה דף ז׳/.test(hrA[0]?hrA[0].t:''),'עם לשון יש״א ברכה דף ז׳');

  // 6. הכרעה 13, דרגה 1: צורת השעה ביתדות - אימות כפול, כשר
  const C=rel(['0001','0001','0001','0100']); // בית 9 = קהלה? לא משנה: צדק (1010) בבית 10
  const hrC=C.ks.filter(n=>/אימות כפול: צורת השעה \(צדק\) נמצאת ביתדות/.test(n.t));
  chk(hrC.length===1&&hrC[0].g===true,'צורת השעה ביתדות: אימות כפול עובר');

  if(dv&&sD!==null) dv.value=sD; if(tv&&sT!==null) tv.value=sT;
  console.log(f===0?'כל בדיקות הכרעות 8/10/13/14/15 עברו':'נכשלו: '+f);
  process.exit(f===0?0:1);
})().catch(e=>{console.error('FATAL',e);process.exit(1);});
