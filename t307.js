// שכבה 307: גלאי שחיקת הציטוטים, מדד כיסוי, data-src על לשונות המקור
const {JSDOM}=require('jsdom');const fs=require('fs');
const dom=new JSDOM(fs.readFileSync('/home/claude/goralot_v24.html','utf8'),
  {runScripts:'dangerously',pretendToBeVisual:true,url:'https://x.local/'});
const w=dom.window; w.alert=()=>{}; w.print=()=>{};
(async()=>{
  await new Promise(r=>setTimeout(r,3000));
  let f=0; const d=w.document;
  const chk=(ok,m)=>{console.log((ok?'  OK ':'  !! ')+m);if(!ok)f++;};

  chk(w.eval('APP_BUILD_INFO.layer')>=307,'APP_BUILD_INFO.layer >= 307');

  // 1. הקורפוס: 379 יחידות מחמשת המאגרים
  const n=w.eval('quoteCorpus307().length');
  chk(n===379,'379 יחידות ציטוט ('+n+')');
  const q=JSON.parse(w.eval('JSON.stringify(quoteErosionAudit307())'));
  chk(q.ok===true,'הגלאי ירוק: '+q.verdict.slice(0,90));

  // 2. הגלאי תופס עריכה שקטה (אימות שלילי): שינוי אות אחת בציטוט מפיל אותו
  const neg=w.eval('(function(){ var sv=MISHPAT_COND[0].q; MISHPAT_COND[0].q=sv+"X"; var r=quoteErosionAudit307(); MISHPAT_COND[0].q=sv; return r.ok; })()');
  chk(neg===false,'עריכת אות אחת בציטוט נתפסת');
  chk(w.eval('quoteErosionAudit307().ok')===true,'ואחרי ההחזרה - ירוק שוב');

  // 3. מדד הכיסוי בתוך הפסק
  chk(/ספר המשפט: 14 עמ׳/.test(q.verdict)&&/הרב כדורי: 18 עמ׳/.test(q.verdict)&&/לוח הדינים: 8 עמ׳/.test(q.verdict),
    'מדד הכיסוי בפסק האודיט');

  // 4. רשום ברשם: runAllAudits285 כולל אותו וירוק
  const ra=JSON.parse(w.eval('JSON.stringify(runAllAudits285())'));
  chk(ra.ok===true&&ra.results.some(r=>/שחיקת הציטוטים/.test(r.name)),'רשום ברשם האודיטים: '+ra.results.length+' אודיטים ירוקים');

  // 5. data-src: בניית דוח עם סעיף מותנה שמתקיים, ובדיקת העטיפה
  d.getElementById('qtext').value='האם יצליח';
  let built=false;
  for(let t=0;t<25&&!built;t++){
    w.eval('randomMothers()');
    await new Promise(r=>setTimeout(r,50));
    if(w.eval('(mishpatCondApply(lastAll)||[]).length')>0){ w.eval('buildMap()'); built=true; }
  }
  if(built){
    await new Promise(r=>setTimeout(r,1100));
    const spans=d.querySelectorAll('i[data-src="נתיב אור הגנוז"][data-page]');
    chk(spans.length>0,'לשונות המקור עטופות data-src/data-page ('+spans.length+')');
    chk([...spans].every(sp=>/^\d+$/.test(sp.getAttribute('data-page'))),'data-page מספרי בכולן');
  }else{
    chk(false,'לא נמצאה מפה עם סעיף מותנה ב-25 נסיונות');
    f++; // הבדיקה השנייה לא רצה
  }

  console.log(f===0?'כל בדיקות שכבה 307 עברו':'נכשלו: '+f);
  process.exit(f===0?0:1);
})().catch(e=>{console.error('FATAL',e);process.exit(1);});
