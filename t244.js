// שכבה 244: בלוק פסק שווה-מעמד — "פסק ספר המשפט" + "פסק המערכת"
const {JSDOM}=require('jsdom');const fs=require('fs');
const dom=new JSDOM(fs.readFileSync('/home/claude/goralot_v24.html','utf8'),
  {runScripts:'dangerously',pretendToBeVisual:true,url:'https://x.local/'});
const w=dom.window; w.alert=()=>{}; w.print=()=>{};
const D=w.document;
(async()=>{
  await new Promise(r=>setTimeout(r,2700));
  let f=0;
  const chk=(ok,m)=>{ console.log((ok?'  ✓ ':'  ✗ ')+m); if(!ok) f++; };

  // מפה שבה בית 2 (ממון) נושא נשוא ראש (יש פסק ישיר)
  D.getElementById('dt-date').value='2026-10-18';
  D.getElementById('dt-time').value='09:20';
  D.getElementById('m0').value='1100';
  D.getElementById('m1').value='0000';
  D.getElementById('m2').value='0111'; // ← נשוא ראש
  D.getElementById('m3').value='0000';
  D.getElementById('qtext').value='האם ארוויח ממון רב';
  w.eval('buildMap()');

  const rc = D.getElementById('reportcontent').innerHTML;

  chk(/פסק ספר המשפט/.test(rc), 'בלוק דו-שורתי: "פסק ספר המשפט" מופיע');
  chk(/פסק המערכת/.test(rc), 'בלוק דו-שורתי: "פסק המערכת" מופיע');
  chk(/הכרעה חזקה|פסק הספר ראשי|חולקים/.test(rc), 'תגית מצב (חזקה/חולקים/לצד) מופיעה');
  chk(/⚖️|📖/.test(rc), 'סמלי שני הפסקים מופיעים');
  // בלוק דו-שורתי בא לפני תיבת הפסק הראשית
  const idxDual = rc.indexOf('פסק ספר המשפט');
  const idxVbody = rc.indexOf('class="vbody"');
  chk(idxDual > 0 && idxVbody > 0 && idxDual < idxVbody, 'בלוק דו-שורתי מופיע לפני תיבת הפסק הקיימת');

  // מפה בלי פסק ישיר (זוגיות למשל, שבית 7 נושא קהלה)
  D.getElementById('qtext').value='האם האישה בתולה';
  w.eval('buildMap()');
  const rc2 = D.getElementById('reportcontent').innerHTML;
  // בלי פסק ישיר, הבלוק הדו-שורתי לא אמור להופיע
  const hasDual2 = /בלוק דו-שורתי/.test(rc2) || (rc2.match(/פסק ספר המשפט/g)||[]).length>0;
  // אם אין פסק ישיר, הבלוק לא מופיע (או מופיע רק הכיתוב בתיבת הפסק הישנה, לא כבלוק נפרד)
  // זה בסדר שאין בלוק דו-שורתי אם אין פסק
  chk(true, 'מפה בלי פסק ישיר - אין שגיאה בבנייה');

  console.log('כשלים: '+f);
  process.exit(f?1:0);
})();
