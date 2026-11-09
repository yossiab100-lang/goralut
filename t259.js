// שכבה 259 (עודכן בשכבה 282): חלק 0 - הבלוק הקבוע בראש הפרומפט.
// עדכון 282: נמצא שה-API חסר זיכרון (כל קריאה עצמאית), ולכן מנגנון
// "פעם אחת לשיחה" של פורמט B הפנה את המודל לחומר שלא קיבל. מעתה חלק 0
// נשלח במלואו בכל קריאה, וזה מה שנבדק כאן.
const {JSDOM}=require('jsdom');const fs=require('fs');
const dom=new JSDOM(fs.readFileSync('/home/claude/goralot_v24.html','utf8'),
  {runScripts:'dangerously',pretendToBeVisual:true,url:'https://x.local/'});
const w=dom.window; w.alert=()=>{};
(async()=>{
  await new Promise(r=>setTimeout(r,3000));
  let f=0; const d=w.document;
  const chk=(ok,m)=>{console.log((ok?'  OK ':'  !! ')+m);if(!ok)f++;};

  d.getElementById('qtext').value='האם אצליח במסחר?';
  let built=false;
  for(let t=0;t<12&&!built;t++){ w.eval('randomMothers()');
    if(w.eval('(typeof lastAll!=="undefined"&&lastAll)?lastAll.length:0')===16) built=true; }
  chk(built,'נבנתה מפה תקפה');
  await new Promise(r=>setTimeout(r,900));
  const caps=[];
  w.fetch=function(url,opts){ try{ const b=JSON.parse(opts.body); caps.push(b.messages[0].content); }catch(e){}
    return Promise.resolve({ok:true,status:200,json:()=>Promise.resolve({content:[{text:'אוקי'}],stop_reason:'end_turn'})}); };
  try{ w.eval('askAIInterpretation()'); }catch(e){}
  await new Promise(r=>setTimeout(r,2600));
  // מאז שכבה 288 כל קריאה שולחת גם בקשת השלמה - משווים ראשיות בלבד (כמו t282)
  const mains=()=>caps.filter(c=>String(c).indexOf('═══ בקשת השלמה ═══')<0);
  const p1=mains()[0]||'';
  chk(!!p1,'פרומפט ראשון נשלח');
  const i0=p1.indexOf('═══ חלק 0');
  chk(i0>=0,'חלק 0 מלא קיים בפרומפט הראשון');
  chk(i0>=0&&i0<400,'חלק 0 יושב בראש הפרומפט (מיקום '+i0+')');
  chk(/לוחות ופרקים מן הספר/.test(p1),'תוכן הלוחות בתוך חלק 0');
  chk(/סוף חלק 0/.test(p1),'סימן סוף חלק 0');
  chk(!/═══ חומר המקור שאינו מוצג בדוח שעל המסך/.test(p1),'הגוש הישן באמצע הפרומפט הוסר');

  // שאלה שנייה: חלק 0 נשלח שוב במלואו (עדכון 282)
  try{ w.eval('askAIInterpretation()'); }catch(e){}
  await new Promise(r=>setTimeout(r,2600));
  const p2=mains()[1]||'';
  chk(!!p2,'פרומפט שני נשלח');
  chk(/סוף חלק 0/.test(p2),'שאלה שנייה: חלק 0 המלא נשלח שוב (כל קריאה עצמאית)');
  chk(!/חלק 0: הבלוק הקבוע — הפניה/.test(p2),'אין יותר נוסח הפניה לבלוק שלא נשלח');
  chk(Math.abs(p2.length-p1.length)<p1.length*0.25,'שני הפרומפטים באותו סדר גודל ('+p1.length+' / '+p2.length+')');
  const src=fs.readFileSync('/home/claude/goralot_v24.html','utf8');
  chk(src.indexOf('נשלח אליך במלואו בראש השאלה הראשונה בשיחה זו')<0,'נוסח ההפניה נמחק מהקוד');
  chk(/מצורף אוטומטית לכל שאלה/.test(src),'הממשק מסביר את ההתנהגות החדשה');

  console.log(f===0?'כל בדיקות שכבה 259 עברו':'נכשלו: '+f);
  process.exit(f===0?0:1);
})().catch(e=>{console.error('FATAL',e);process.exit(1);});
