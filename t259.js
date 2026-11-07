// שכבה 259 (פורמט B, הכרעת המשתמש 26.10.2026): הבלוק הקבוע — חלק 0 בראש
// הפרומפט, נשלח פעם אחת לשיחה; בשאלות המשך נשלחת הפניה בלבד.
const {JSDOM}=require('jsdom');const fs=require('fs');
const dom=new JSDOM(fs.readFileSync('/home/claude/goralot_v24.html','utf8'),
  {runScripts:'dangerously',pretendToBeVisual:true,url:'https://x.local/'});
const w=dom.window; w.alert=()=>{}; w.print=()=>{};
(async()=>{
  await new Promise(r=>setTimeout(r,2500));
  let f=0; const d=w.document;
  const chk=(ok,m)=>{console.log((ok?'  OK ':'  !! ')+m);if(!ok)f++;};

  // לכידת הפרומפט: עוטפים את fetch
  let cap=null;
  w.fetch=function(u,o){ cap=o&&o.body; return Promise.resolve({ok:false,status:599,json:()=>Promise.resolve({}),text:()=>Promise.resolve('')}); };
  w.eval('randomMothers()'); w.eval('castToMap&&castToMap()');
  await new Promise(r=>setTimeout(r,2000));

  // שאלה ראשונה: חלק 0 מלא בראש
  cap=null; try{ await w.eval('askAIInterpretation()'); }catch(e){}
  await new Promise(r=>setTimeout(r,500));
  chk(!!cap,'פרומפט ראשון נשלח');
  const p1=cap?JSON.parse(cap).messages[0].content:'';
  const i0=p1.indexOf('חלק 0: הבלוק הקבוע — לוחות ופרקים מן הספר');
  chk(i0>=0,'חלק 0 מלא קיים בפרומפט הראשון');
  chk(i0>=0&&i0<400,'חלק 0 יושב בראש הפרומפט (מיקום '+i0+')');
  chk(/לוחות ופרקים מלאים מן הספר/.test(p1),'תוכן הלוחות בתוך חלק 0');
  chk(/סוף חלק 0/.test(p1),'סימן סוף חלק 0');
  chk(!/═══ חומר המקור שאינו מוצג בדוח שעל המסך/.test(p1),'הגוש הישן באמצע הפרומפט הוסר');

  // שאלה שנייה: הפניה בלבד
  cap=null; try{ await w.eval('askAIInterpretation()'); }catch(e){}
  await new Promise(r=>setTimeout(r,500));
  const p2=cap?JSON.parse(cap).messages[0].content:'';
  chk(/חלק 0: הבלוק הקבוע — הפניה/.test(p2),'שאלה שנייה: הפניה בלבד');
  chk(!/סוף חלק 0/.test(p2),'שאלה שנייה: התוכן המלא לא נשלח שוב');
  chk(p2.length<p1.length-3000,'חיסכון ממשי: '+(p1.length-p2.length).toLocaleString('en-US')+' תווים');

  // תיבת הצירוף מחדש
  const cb=d.getElementById('static-lib-resend');
  chk(!!cb,'תיבת "צרף מחדש" קיימת');
  if(cb){ cb.checked=true; cb.onchange&&cb.onchange.call(cb); w.eval('window.__staticLibSent=false');
    cap=null; try{ await w.eval('askAIInterpretation()'); }catch(e){}
    await new Promise(r=>setTimeout(r,500));
    const p3=cap?JSON.parse(cap).messages[0].content:'';
    chk(/סוף חלק 0/.test(p3),'אחרי סימון: הבלוק המלא נשלח שוב');
  }

  console.log(f===0?'כל בדיקות שכבה 259 עברו':'נכשלו: '+f);
  process.exit(f===0?0:1);
})().catch(e=>{console.error('FATAL',e);process.exit(1);});
