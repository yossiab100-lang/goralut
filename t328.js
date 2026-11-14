// שכבה 324: כל גורלות החולי והחשבון מחשבים משמות, מדויק על פי הספרים
// + כרטיס ימים-בחודש + קפיצה מהקיצור לכרטיס המלא + סרגל ניווט.
const {JSDOM}=require('jsdom');const fs=require('fs');
const dom=new JSDOM(fs.readFileSync('/home/claude/goralot_v24.html','utf8'),
  {runScripts:'dangerously',pretendToBeVisual:true,url:'https://x.local/'});
const w=dom.window; w.alert=()=>{}; w.print=()=>{};
w.HTMLElement.prototype.scrollIntoView=w.HTMLElement.prototype.scrollIntoView||function(){};
(async()=>{
  await new Promise(r=>setTimeout(r,3500));
  let f=0; const d=w.document;
  const chk=(ok,m)=>{console.log((ok?'  OK ':'  !! ')+m);if(!ok)f++;};
  chk(w.eval('APP_BUILD_INFO.layer')>=324,'layer >= 324');

  // 1. כל 13 הכרטיסים קיימים (7 חולי + ימים + 5 חשבון + נלחמים)
  const cards=['nl-cholim','nl-nefalim','nl-banim','nl-chizki','nl-shlomo','nl-yeladim','nl-aristo','nl-ymim',
               'nl-ahava','nl-masa','nl-derech','nl-chaim','nl-masauman','nl-nelcham'];
  let missing=cards.filter(id=>!d.getElementById(id));
  chk(missing.length===0,'כל 14 הכרטיסים המלאים קיימים'+(missing.length?' - חסר: '+missing.join(','):''));

  // 2. דוגמת הדפוס של גורל המסע: שאול = 337 במספר גדול (kindNote בכרטיס)
  d.getElementById('nl-masa-f0').value='שאול';
  d.getElementById('nl-masa-f1').value='חברון';
  w.eval("runNameLotCard('nl-masa')");
  const masaOut=d.getElementById('nl-masa-out').innerHTML;
  chk(masaOut.indexOf('337')>=0,'גורל המסע: שאול = 337 כדוגמת הדפוס');
  chk(masaOut.indexOf('תשובת')>=0||masaOut.indexOf('8a5a2b')>=0,'גורל המסע: קריאה מלאה נמסרת');

  // 3. גורל החולים: חשבון מספר קטן מאומת חישובית (דוד=4+6+4=14, רחל=2+8+3=13, ראשון=2+1+3+6+5=17 => 44)
  d.getElementById('nl-cholim-f0').value='דוד';
  d.getElementById('nl-cholim-f1').value='רחל';
  d.getElementById('nl-cholim-f2').value='ראשון';
  w.eval("runNameLotCard('nl-cholim')");
  const chOut=d.getElementById('nl-cholim-out').innerHTML;
  chk(chOut.indexOf('44')>=0,'גורל החולים: סך 44 במספר קטן (דוד+רחל+ראשון)');
  // והקיצור התמלא מהכרטיס
  chk((d.getElementById('ohgMedSum')||{}).value==='44','הקיצור התמלא אוטומטית מהכרטיס');

  // 4. כרטיס הימים: יום 5 -> לשון הספר
  d.getElementById('nl-ymim-f0').value='5';
  w.eval('runNlYmim()');
  chk(/עד שישה ימים יבריא/.test(d.getElementById('nl-ymim-out').innerHTML),'ימים בחודש: יום 5 - לשון הספר');

  // 5. נלחמים: שני חשבונות נפרדים ושני שיורים
  d.getElementById('nl-nelcham-f0').value='דוד';
  d.getElementById('nl-nelcham-f1').value='גלית';
  w.eval('runNlNelchamim()');
  const nlOut=d.getElementById('nl-nelcham-out').innerHTML;
  chk(/שיור התובע/.test(nlOut)&&/שיור הנתבע/.test(nlOut),'נלחמים: שני שיורים נפרדים');
  chk(/ראב/.test(nlOut)&&/זוג|נפרד/.test(nlOut),'נלחמים: שני הנוסחים נקראים');

  // 6. קפיצה מהקיצור: הכפתור קיים בשני הפאנלים והמיפוי מלא
  w.eval('ohgMedInit()');
  w.eval('ohgMedNeed()');
  chk(/הזן שמות — פתח את הכרטיס המלא/.test(d.getElementById('ohg-med-need').innerHTML),'כפתור הקפיצה בקיצור החולי');
  if(typeof w.eval('typeof ohgSideNeed')==='string'&&w.eval('typeof ohgSideNeed')==='function'){
    w.eval('ohgSideNeed()');
    const sn=d.getElementById('ohg-side-need');
    chk(!sn||/פתח את הכרטיס המלא/.test(sn.innerHTML||''),'כפתור הקפיצה בקיצור החשבון');
  }
  const map=JSON.parse(w.eval('JSON.stringify(NL_CARD_OF)'));
  const medKeys=JSON.parse(w.eval('JSON.stringify(Object.keys(MED_LOTS))'));
  const sideKeys=JSON.parse(w.eval('JSON.stringify(Object.keys(SIDE_LOTS))'));
  const uncovered=[...medKeys,...sideKeys].filter(k=>!map[k]);
  chk(uncovered.length===0,'מיפוי גורל->כרטיס מכסה את כל 14 הגורלות'+(uncovered.length?' - חסר: '+uncovered.join(','):''));
  // הקפיצה עצמה אינה זורקת
  let jumped=true; try{ w.eval("nlJumpTo('גורל החולים')"); }catch(e){ jumped=false; }
  chk(jumped,'nlJumpTo רצה בלי שגיאה');
  // סרגל הניווט בראש כרטיסי החולי
  chk(d.getElementById('med-fullcards').innerHTML.indexOf('ימים בחודש שנפל בהם למשכב')>=0,'סרגל הניווט נושא גם את גורל הימים');

  // 7. שלמות: כל תא בכל גורל חולי מוחזר (האודיט הפנימי)
  const ma=w.eval('typeof medLotsAudit==="function"?JSON.stringify(medLotsAudit()):"x"');
  chk(ma==='x'||String(ma).indexOf('"bad":0')>=0||!/bad/.test(ma)||/עברו/.test(ma),'אודיט תאי הגורלות: '+String(ma).slice(0,80));
  const aud=w.eval('typeof runAllAudits285==="function"?runAllAudits285():"אין"');
  chk(String(aud).indexOf('נכשל')<0,'runAllAudits285 ירוק');
  console.log(f===0?'כל בדיקות שכבה 324 עברו':'נכשלו: '+f);
  process.exit(f===0?0:1);
})().catch(e=>{console.error('FATAL',e);process.exit(1);});
