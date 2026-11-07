// שכבה 306: כרטיסיות שינון - חפיסות מהנתונים המאומתים בלבד, היפוך, תור חזרה
const {JSDOM}=require('jsdom');const fs=require('fs');
const dom=new JSDOM(fs.readFileSync('/home/claude/goralot_v24.html','utf8'),
  {runScripts:'dangerously',pretendToBeVisual:true,url:'https://x.local/'});
const w=dom.window; w.alert=()=>{}; w.print=()=>{};
(async()=>{
  await new Promise(r=>setTimeout(r,3000));
  let f=0; const d=w.document;
  const chk=(ok,m)=>{console.log((ok?'  OK ':'  !! ')+m);if(!ok)f++;};

  chk(w.eval('APP_BUILD_INFO.layer')>=306,'APP_BUILD_INFO.layer >= 306');

  // 1. החפיסות נבנות מהנתונים הקיימים, במניין מדויק
  const D=JSON.parse(w.eval('JSON.stringify((function(){var D=flashDecks306();var o={};Object.keys(D).forEach(function(k){o[k]=D[k].length;});return o;})())'));
  chk(D['סימני הזכירה']===w.eval('MNEMONICS.length'),'חפיסת סימני הזכירה = MNEMONICS ('+D['סימני הזכירה']+')');
  chk(D['זיהוי צורה מן הציור']===16,'חפיסת הציורים: 16 צורות');
  chk(D['כוכב ומזל של כל צורה']===16,'חפיסת כוכב ומזל: 16');
  chk(D['הזוגות המנוגדים']===w.eval('OPPOSITE_PAIRS.length'),'חפיסת הזוגות = OPPOSITE_PAIRS ('+D['הזוגות המנוגדים']+')');
  chk(D['המלאך של כל צורה']>=14,'חפיסת המלאכים: '+D['המלאך של כל צורה']);

  // 2. תוכן הקלפים נאמן למקור: קלף נשוא ראש נושא את צדק/דגים מה-FIGS עצמו
  const card=JSON.parse(w.eval('JSON.stringify(flashDecks306()["כוכב ומזל של כל צורה"].filter(function(c){return c.q.indexOf("נשוא ראש")>=0;})[0])'));
  chk(!!card&&/צדק/.test(card.a)&&/דגים/.test(card.a),'קלף נשוא ראש: צדק + דגים (כבנתוני FIGS)');
  chk(/מסורת חלופית/.test(card.a),'והקלף מפנה למסורת החלופית במקום להעלימה');

  // 3. הבנייה והזרימה: התחלה, היפוך, ידעתי, לחזרה (הקלף חוזר לסוף התור)
  chk(w.eval('buildFlashcards306()')===true,'buildFlashcards306 נבנתה לתוך flash-box');
  chk(!!d.getElementById('flash-card'),'תיבת הקלף קיימת');
  w.eval('flashStart306("סימני הזכירה")');
  const n0=w.eval('FLASH306.deck.length');
  chk(n0===w.eval('MNEMONICS.length'),'החפיסה נטענה ('+n0+')');
  chk(/הפוך את הקלף/.test(d.getElementById('flash-card').textContent),'צד השאלה מוצג עם כפתור היפוך');
  w.eval('flashFlip306()');
  chk(/ידעתי/.test(d.getElementById('flash-card').textContent),'אחרי ההיפוך: כפתורי ידעתי/לחזרה');
  w.eval('flashNext306(false)');
  chk(w.eval('FLASH306.deck.length')===n0+1&&w.eval('FLASH306.again')===1,'"לחזרה" מחזיר את הקלף לסוף התור');
  w.eval('flashNext306(true)');
  chk(w.eval('FLASH306.know')===1,'"ידעתי" נספר');

  // 4. סיום חפיסה מציג סיכום וכפתור ערבוב
  w.eval('(function(){ while(FLASH306.i<FLASH306.deck.length) flashNext306(true); })()');
  chk(/סיימת את החפיסה/.test(d.getElementById('flash-card').textContent),'מסך הסיום מוצג');
  chk(/ערבב ושוב/.test(d.getElementById('flash-card').textContent),'כפתור ערבב-ושוב קיים');

  // 5. הרישום הדחוי של 291 כולל את הכרטיסיות
  chk(w.eval('typeof PENDING_FILL291["flash306"]')==='object','flash306 רשום במילוי הדחוי');

  console.log(f===0?'כל בדיקות שכבה 306 עברו':'נכשלו: '+f);
  process.exit(f===0?0:1);
})().catch(e=>{console.error('FATAL',e);process.exit(1);});
