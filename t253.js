// שכבה 253: שקיפות חישוב בגורלות הנלווים + תיבות שיטה כלשון המקור
const {JSDOM}=require('jsdom');const fs=require('fs');
const dom=new JSDOM(fs.readFileSync('/home/claude/goralot_v24.html','utf8'),
  {runScripts:'dangerously',pretendToBeVisual:true,url:'https://x.local/'});
const w=dom.window; w.alert=()=>{}; w.print=()=>{};
(async()=>{
  await new Promise(r=>setTimeout(r,2200));
  let f=0; const d=w.document;
  const chk=(ok,m)=>{console.log((ok?'  OK ':'  !! ')+m);if(!ok)f++;};

  // 1. ההלפר
  chk(typeof w.gemBreakdown==='function','gemBreakdown קיים');
  const bd=w.eval(`gemBreakdown([{label:'שם',word:'שרה'},{label:'חודש',val:7}],12)`);
  chk(bd.total===17,'gemBreakdown: שרה(10)+7=17 ('+bd.total+')');
  chk(bd.rem===5,'gemBreakdown: 17 mod 12 = 5 ('+bd.rem+')');
  const bd0=w.eval(`gemBreakdown([{label:'x',word:'יב'}],12)`); // י=1 ב=2 → 3
  chk(bd0.rem===3,'gemBreakdown שארית קטנה ('+bd0.rem+')');
  const bd9=w.eval(`gemBreakdown([{label:'x',val:18}],9)`);
  chk(bd9.rem===9,'שארית 0 → ערך מלא ט׳ ('+bd9.rem+')');

  // 2. עקרה — פירוט בחלון התוצאה
  d.getElementById('akara-f').value='שרה'; d.getElementById('akara-fm').value='רבקה';
  d.getElementById('akara-m').value='יעקב'; const mm=d.getElementById('ak-mm'); if(mm) mm.value='רחל';
  w.eval('calcAkara()');
  const akr=(d.getElementById('ak-result')||d.getElementById('akara-result')).innerHTML;
  chk(/פירוט החישוב/.test(akr),'עקרה: פירוט החישוב מוצג');
  chk(/ש=3/.test(akr),'עקרה: ערכי אותיות מוצגים');

  // 3. מעוברת
  d.getElementById('meub-mom').value='רחל'; d.getElementById('meub-dad').value='יעקב';
  w.eval('calcMeuberet()');
  chk(/פירוט החישוב/.test(d.getElementById('meub-result').innerHTML),'מעוברת: פירוט מוצג');

  // 4. מתושלח
  if(d.getElementById('mt1')){
    d.getElementById('mt1').value='דוד'; d.getElementById('mt2').value='שרה';
    w.eval('calcMethuselah()');
    const mb=d.getElementById('met-body').innerHTML;
    chk(/פירוט החישוב/.test(mb),'מתושלח: פירוט מוצג');
    chk(/והורד שתים/.test(mb)&&/שתי קריאות/.test(mb),'מתושלח: שתי קריאות "והורד שתים" מוצגות');
  } else chk(false,'מתושלח: שדות mt1/mt2 לא נמצאו');

  // 5. גורל החולה — המחשבון האותנטי
  chk(typeof w.calcCholehAuto==='function','calcCholehAuto קיים');
  d.getElementById('cho-name').value='דוד'; d.getElementById('cho-mom').value='רחל';
  d.getElementById('cho-fellday').value='1';
  w.eval('calcCholehAuto()');
  const car=d.getElementById('choleh-auto-result').innerHTML;
  chk(/פירוט החישוב/.test(car),'חולה: פירוט מוצג');
  // דוד=14, רחל=13, +1=28 → 28 mod 12 = 4 → סרטן
  chk(/סרטן/.test(car),'חולה: דוד+רחל+1=28 → שארית 4 → סרטן');
  chk(d.getElementById('cho-mzl').value==='סרטן','חולה: המזל נבחר אוטומטית בבורר');

  // 6. דניאל — עזר הנקודות
  chk(typeof w.danielDots==='function','danielDots קיים');
  d.getElementById('dan-r1').value='3'; d.getElementById('dan-r2').value='4';
  d.getElementById('dan-r3').value='5'; d.getElementById('dan-r4').value='6';
  w.eval('danielDots()');
  const ddr=d.getElementById('dan-dots-result').innerHTML;
  chk(/0101/.test(ddr),'דניאל: תבנית 0101 מ-3,4,5,6');
  chk(/הצורה שיצאה: <b>(?!לא זוהתה)/.test(ddr),'דניאל: צורה זוהתה בשם');
  chk(/באיזה בית נפלה/.test(ddr),'דניאל: פער הבית נמסר');

  // 7. תיבות שיטה כלשון המקור בפאנלים
  const P=id=>d.getElementById('s-'+id)?.innerHTML||'';
  chk(/טור מנקודות בלי כוונה/.test(P('daniel')),'דניאל: לשון המקור בפאנל');
  chk(!/תן אצבעך על אחד מ-16 הריבועים/.test(P('daniel')),'דניאל: שיטת האצבע שהומצאה הוסרה');
  chk(/יסגור עינו/.test(P('ayin')),'עין: לשון המקור בפאנל');
  chk(/וכמה ימים בחדש/.test(P('akara')),'עקרה: "וכמה ימים בחדש" בכרטיס השיטה');
  chk(!/אין יום, רק חודש/.test(P('akara')),'עקרה: הטענה השגויה "אין יום" הוסרה');
  chk(/וישליכם/.test(P('choleh'))&&/י״ב י״ב/.test(P('choleh')),'חולה: לשון המקור בפאנל');
  chk(/דף קט/.test(P('shabazi')),'שבזי: מקור דף קט בפאנל');
  chk(/איזו השלכה משמשת/.test(P('gematria')),'גימטריה: טבלת שימושי ההשלכות');

  // 8. גימטריה — שלוש השלכות
  d.getElementById('gem-a').value='יוסף'; d.getElementById('gem-b').value='שרה';
  w.eval('calcGem()');
  const gm=d.getElementById('gem-mods');
  chk(gm&&/י״ב/.test(gm.innerHTML)&&/ז׳/.test(gm.innerHTML),'גימטריה: השלכות ט/יב/ז מוצגות');

  console.log(f===0?'כל בדיקות שכבה 253 עברו':'נכשלו: '+f);
  process.exit(f===0?0:1);
})().catch(e=>{console.error('FATAL',e);process.exit(1);});
