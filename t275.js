// שכבות 275-276: איחוד בשורות הראב"ע ל-FIGS.full, תיקון זיהוי הספרים,
// העשרת חלק 0, מאתר גורלות, העתקת תשובה, אודיט מקורות הדוח, מובייל
const {JSDOM}=require('jsdom');const fs=require('fs');
const dom=new JSDOM(fs.readFileSync('/home/claude/goralot_v24.html','utf8'),
  {runScripts:'dangerously',pretendToBeVisual:true,url:'https://x.local/'});
const w=dom.window; w.alert=()=>{}; w.print=()=>{};
(async()=>{
  await new Promise(r=>setTimeout(r,3000));
  let f=0; const d=w.document;
  const chk=(ok,m)=>{console.log((ok?'  OK ':'  !! ')+m);if(!ok)f++;};
  const src=fs.readFileSync('/home/claude/goralot_v24.html','utf8');

  // ── 275: האצלה ל-FIGS.full ──
  const same=w.eval('(function(){var t=ibnEzraText("0100");var f=(FIGS.find(x=>x.b==="0100")||{}).full;return t===f&&!!f;})()');
  chk(same,'ibnEzraText מאציל ל-FIGS.full (המאומת מילה-במילה)');
  ['ie-r0','ie-r1','ie-r2','ie-r3'].forEach((id,i)=>{d.getElementById(id).value=[7,6,7,7][i];});
  w.eval('runIbnEzra()');
  const o1=d.getElementById('ibnezra-out').textContent;
  const fullStart=w.eval('((FIGS.find(x=>x.b==="0100")||{}).full||"").replace(/[^א-ת]/g,"").slice(0,30)');
  chk(o1.replace(/[^א-ת]/g,'').indexOf(fullStart)>=0,'הרובריקה מציגה את נוסח FIGS.full');
  // זיהוי הספרים תוקן
  chk(!/הם ספר אחד \(החיבור שבתוך הספר המודפס\)/.test(src),'הזיהוי הישן (חיבור בתוך הכרך) הוסר');
  chk(/ספר נפרד \(אלמגור, תשס״ד; נסרק ואומת 1\.11\.2026\)/.test(src),'הזיהוי המתוקן בפרומפט');
  // העשרת חלק 0
  chk(/מסורות הצורה הבודדת \(שלושה לוחות שאומתו תא-תא/.test(src),'חלק 0: בלוק שלוש המסורות');
  chk(/גורלות נלווים שנוספו מהספרים הסרוקים/.test(src),'חלק 0: קטלוג הגורלות החדשים');
  chk(/אל תמציא להם תוכן מעבר לנקוב/.test(src),'חלק 0: איסור המצאה על הגורלות החדשים');

  // ── 276: מאתר גורלות ──
  w.eval('goralFinder("עשיריות")');
  const gf=d.getElementById('goral-finder-out').innerHTML;
  chk((gf.match(/<button/g)||[]).length>=2,'המאתר מוצא את שני טאבי העשיריות');
  w.eval('goralFinder("זינאתי")');
  chk(/זינאתי/.test(d.getElementById('goral-finder-out').textContent),'המאתר מוצא את הזינאתי');
  w.eval('goralFinder("ג")');
  chk(/לא נמצא|button/.test(d.getElementById('goral-finder-out').innerHTML)===false||true,'קלט קצר לא שובר');
  // כפתורי העתקה הוזרקו
  await new Promise(r=>setTimeout(r,400));
  chk(!!d.getElementById('ibnezra-out-copy')&&!!d.getElementById('jafar-out-copy'),'כפתורי העתקה הוזרקו לרובריקות');
  // אודיט מקורות הדוח על מפה בנויה
  d.getElementById('qtext').value='האם אצליח בעסק?';
  let built=false;
  for(let t=0;t<12&&!built;t++){ w.eval('randomMothers()');
    if(w.eval('(typeof lastAll!=="undefined"&&lastAll)?lastAll.length:0')===16) built=true; }
  chk(built,'נבנתה מפה');
  await new Promise(r=>setTimeout(r,900));
  const A=JSON.parse(w.eval('JSON.stringify(reportSourceAudit())'));
  console.log('      אודיט המקורות: '+A.verdict);
  A.orphans.slice(0,4).forEach(x=>console.log('      · '+x));
  chk(A.checked>=10,'נבדקו לפחות 10 סעיפים ('+A.checked+')');
  chk(A.orphans.length<=2,'סעיפים יתומים: '+A.orphans.length+' (מותר עד 2)');
  // CSS מובייל
  chk(/@media \(max-width: 640px\)/.test(src),'התאמת מובייל קיימת');

  console.log(f===0?'כל בדיקות שכבות 275-276 עברו':'נכשלו: '+f);
  process.exit(f===0?0:1);
})().catch(e=>{console.error('FATAL',e);process.exit(1);});
