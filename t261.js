// שכבה 261 (הנחיית המשתמש 27.10.2026): כרטיס מלא לכל גורל חשבון —
// הזנת שמות, חישוב צעד-צעד, שארית וקריאה כלשון המקור; ציור הירח; קיצורי דרך מסומנים
const {JSDOM}=require('jsdom');const fs=require('fs');
const dom=new JSDOM(fs.readFileSync('/home/claude/goralot_v24.html','utf8'),
  {runScripts:'dangerously',pretendToBeVisual:true,url:'https://x.local/'});
const w=dom.window; w.alert=()=>{}; w.print=()=>{};
(async()=>{
  await new Promise(r=>setTimeout(r,3000));
  let f=0; const d=w.document;
  const chk=(ok,m)=>{console.log((ok?'  OK ':'  !! ')+m);if(!ok)f++;};
  const set=(id,v)=>{const e=d.getElementById(id); if(e) e.value=v; return !!e;};

  // הכרטיסים נבנו במקומות הנכונים
  const inSec=(cid,sec)=>{const el=d.getElementById(cid);return el&&!!el.closest('#s-'+sec);};
  chk(inSec('nl-cholim','ohg-med'),'גורל החולים: כרטיס מלא בטאב החולי');
  chk(inSec('nl-nefalim','ohg-med')&&inSec('nl-aristo','ohg-med'),'נפלים + אריסטו בטאב החולי');
  chk(inSec('nl-masa','ohg-side')&&inSec('nl-nelcham','ohg-side')&&inSec('nl-ezra','ohg-side'),'מסע + נלחמים + עזרא בטאב החשבון');
  chk(inSec('nl-zvab','ohg-zivug')&&inSec('nl-meub','ohg-zivug'),'זיווג ומעוברת בטאב הזיווג');
  chk(inSec('nl-moon','ohg-koldavar'),'ציור הירח בטאב לדעת שום דבר');

  // גורל החולים [123, מספר קטן נעול]: דוד(14)+רחל(13)+ראשון(17)=44 → השלך ט׳: 8
  set('nl-cholim-f0','דוד'); set('nl-cholim-f1','רחל'); set('nl-cholim-f2','ראשון');
  w.eval('runNameLotCard("nl-cholim")');
  const c1=d.getElementById('nl-cholim-out').innerHTML;
  chk(/44/.test(c1)&&/נשאר 8/.test(c1),'החולים: 44 → שארית 8');
  chk(/מורידים 9 שוב ושוב/.test(c1),'ההסבר "מורידים תשע שוב ושוב" מוצג');
  chk(/גימטריה קטנה/.test(c1)&&/במספר קטן/.test(c1),'מספר קטן נעול כלשון הספר');
  chk(/ותשובת הגורל כלשון הספר/.test(c1),'הקריאה כלשון המקור מוצגת');

  // גורל המסע [122, מספר גדול נעול]: שאול=337 כדוגמת הספר → שארית 4 (337-333)... הספר: נשאר ה׳?
  set('nl-masa-f0','שאול'); set('nl-masa-f1','עיר');
  w.eval('runNameLotCard("nl-masa")');
  const c2=d.getElementById('nl-masa-out').innerHTML;
  chk(/ש=300/.test(c2)&&/337/.test(c2),'המסע: שאול=337 במספר גדול, כדוגמת הספר');
  chk(/מספר גדול/.test(c2),'מספר גדול נעול');

  // גורל הדרך: תוספת י"ג קבועה מופיעה בפירוט
  set('nl-derech-f0','דוד'); set('nl-derech-f1','ירושלים'); set('nl-derech-f2','חמישי');
  w.eval('runNameLotCard("nl-derech")');
  chk(/תוספת שבספר/.test(d.getElementById('nl-derech-out').innerHTML),'הדרך: תוספת י״ג שבספר בפירוט');

  // בורר גדול/קטן בגורל פתוח משנה את התוצאה
  set('nl-banim-f0','שרה'); set('nl-banim-f1','רבקה');
  w.eval('runNameLotCard("nl-banim")');
  const g1=d.getElementById('nl-banim-out').innerHTML;
  d.getElementById('nl-banim-kind').value='small';
  w.eval('runNameLotCard("nl-banim")');
  const g2=d.getElementById('nl-banim-out').innerHTML;
  chk(/הספר אינו מפרש/.test(g1),'גורל פתוח: ההסתייגות מוצגת');
  chk(g1!==g2&&/גימטריה קטנה/.test(g2),'הבורר מחליף בין גדול לקטן');

  // נלחמים: שני חשבונות נפרדים
  set('nl-nelcham-f0','דוד'); set('nl-nelcham-f1','גלית');
  w.eval('runNlNelchamim()');
  const n1=d.getElementById('nl-nelcham-out').innerHTML;
  chk(/שיור התובע/.test(n1)&&/שיור הנתבע/.test(n1),'נלחמים: שני שיורים נפרדים');
  chk(/ראב/.test(n1)&&/שני נוסחים/.test(n1),'נלחמים: שני הנוסחים נמסרים');

  // עזרא: ארבעה שמות → זוג שאריות → שני נוסחים
  set('nl-ezra-f0','יצחק'); set('nl-ezra-f1','שרה'); set('nl-ezra-f2','רבקה'); set('nl-ezra-f3','מלכה');
  w.eval('runNlEzra()');
  const e1=d.getElementById('nl-ezra-out').innerHTML;
  chk(/שארית החתן/.test(e1)&&/שארית הכלה/.test(e1),'עזרא: שתי שאריות');
  chk(/בנוסח הארמי/.test(e1)&&/בנוסח העברי/.test(e1),'עזרא: שני הנוסחים');

  // זיווג א/ב: שמות בלבד → שתי השיטות, התוספות ט"ו וט"ז בפירוט
  set('nl-zvab-f0','יעקב'); set('nl-zvab-f1','רבקה'); set('nl-zvab-f2','רחל'); set('nl-zvab-f3','לאה');
  w.eval('runNlZivugOhg()');
  const z1=d.getElementById('nl-zvab-out').innerHTML;
  chk(/שיטה א \[עמ׳ 99\]/.test(z1)&&/שיטה ב \[עמ׳ 100\]/.test(z1),'זיווג: שתי השיטות');
  chk(/ט״ו/.test(z1)&&/ששה עשר/.test(z1),'התוספות ט״ו וט״ז מוצגות בחשבון');

  // מעוברת: שתי השיטות עם קלטים שונים
  set('nl-meub-f0','רחל'); set('nl-meub-f1','יעקב'); set('nl-meub-f2','ניסן'); set('nl-meub-f3','טבת'); set('nl-meub-f4','רבקה');
  w.eval('runNlMeuberet()');
  const m1=d.getElementById('nl-meub-out').innerHTML;
  chk(/שיטה א/.test(m1)&&/שיטה ב/.test(m1)&&/זכר|נקבה/.test(m1),'מעוברת: שתי שיטות ופסק מין');

  // ציור הירח: שרטוטים → שיורים → הזנה אוטומטית
  w.eval('nlMoonReset()');
  for(let i=0;i<7;i++) w.eval('nlMoonStroke("a")');
  for(let i=0;i<6;i++) w.eval('nlMoonStroke("b")');
  chk(d.getElementById('kd-a').value==='1','ירח: 7 שרטוטים → שיור 1');
  chk(d.getElementById('kd-b').value==='3','ירח: 6 שרטוטים → שיור 3 (שלוש נספר כשלוש)');
  chk(/השלך ג׳ ג׳/.test(d.getElementById('nl-moon-calc').innerHTML),'ירח: החשבון כתוב');
  w.eval('runKolDavar()');
  chk((d.getElementById('kd-result').textContent||'').length>10,'ירח: הקריאה מתקבלת מהשיורים');

  // פאנלי הסכומים מסומנים קיצור דרך ועדיין עובדים
  chk(d.querySelectorAll('.nl-shortcut-note').length===3,'שלושה פאנלי קיצור דרך מסומנים');
  d.getElementById('ohgMedSum').value=44;
  w.eval('(function(){var s=document.getElementById("ohgMedLot"); if(s) s.value="גורל החולים"; runOhgMedLot();})()');
  chk(/נשאר 8/.test(d.getElementById('ohg-med-result').textContent),'קיצור הדרך עדיין מחשב (44 → 8)');

  console.log(f===0?'כל בדיקות שכבה 261 עברו':'נכשלו: '+f);
  process.exit(f===0?0:1);
})().catch(e=>{console.error('FATAL',e);process.exit(1);});
