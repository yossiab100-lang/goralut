// שכבות 271-272: גורל החול לראב"ע [אוצרות מלאכים 112-116] + שלושת הגורלות
// הקצרים [107-108], כולל הכרעת הצמד סוהר/חיבור בשלושה עדים
const {JSDOM}=require('jsdom');const fs=require('fs');
const dom=new JSDOM(fs.readFileSync('/home/claude/goralot_v24.html','utf8'),
  {runScripts:'dangerously',pretendToBeVisual:true,url:'https://x.local/'});
const w=dom.window; w.alert=()=>{}; w.print=()=>{};
(async()=>{
  await new Promise(r=>setTimeout(r,2800));
  let f=0; const d=w.document;
  const chk=(ok,m)=>{console.log((ok?'  OK ':'  !! ')+m);if(!ok)f++;};

  // ── 271: ראב"ע ──
  const A=JSON.parse(w.eval('JSON.stringify(ibnEzraAudit())'));
  chk(A.ok,'ראב״ע: '+A.verdict);
  chk(w.eval('IBNEZRA_FIGS["0110"].nm')==='סוהר'&&w.eval('IBNEZRA_FIGS["1001"].nm')==='חיבור','הצמד המוכרע: סוהר=0110, חיבור=1001');
  // שלושת העדים מסכימים: המערכת, ראב"ע, זינאתי (אחרי התיקון)
  chk(w.eval('FIGMAP["0110"].n')==='סוהר'&&w.eval('ZINATI_FIGS["0110"].nm')==='הסהר','עד+עד: המערכת והזינאתי - 0110 סוהר/הסהר');
  chk(w.eval('FIGMAP["1001"].n')==='חיבור'&&w.eval('ZINATI_FIGS["1001"].nm')==='חיבור','עד+עד: המערכת והזינאתי - 1001 חיבור');
  chk(w.eval('IBNEZRA_FIGS["0100"].nm')==='בר הלחי'&&w.eval('IBNEZRA_FIGS["1011"].nm')==='מאדים','בר הלחי=0100, מאדים=1011');
  // מחשבון: 7,6,7,7 → 0100 בר הלחי
  ['ie-r0','ie-r1','ie-r2','ie-r3'].forEach((id,i)=>{d.getElementById(id).value=[7,6,7,7][i];});
  w.eval('runIbnEzra()');
  const o1=d.getElementById('ibnezra-out').textContent;
  chk(/בר הלחי/.test(o1)&&/אבשרך בשורה טובה/.test(o1),'7-6-7-7 ← בר הלחי, הבשורה כלשון הדפוס');
  chk(/112-116/.test((d.getElementById('s-ibnezra')||{}).textContent||''),'מקור ראב״ע נקוב');

  // ── 272: שלושת הקצרים ──
  const B=JSON.parse(w.eval('JSON.stringify(amShortAudit())'));
  chk(B.ok,'הקצרים: '+B.verdict);
  // סימני החולים: הסימן נקבע לפי יום השבוע, והרצף לפי אותיות הסימן
  const c1=JSON.parse(w.eval('JSON.stringify(amCholehCalc("דוד","רחל",10,1,true))'));
  chk(c1.sign==='חסם','יום א׳ ← סימן חסם');
  // דוד=14 קטן? ד4+ו6+ד4=14; רחל=ר2+ח8+ל3=13 קטן; 14+13+10+1=38; 38 mod3=2 → ספק
  chk(c1.total===38&&c1.rem===2&&c1.verdict==='ספק','דוגמה: 38 ← נשאר ב׳ ← ספק (חסם)');
  const c2=JSON.parse(w.eval('JSON.stringify(amCholehCalc("דוד","רחל",10,3,true))'));
  chk(c2.sign==='מחס'&&c2.verdict===['מות','חיים','ספק'][c2.rem-1],'יום ג׳ ← סימן מחס, הרצף לפי אותיותיו');
  // ישוב הבעל: mod 7, 0→7
  const r1=JSON.parse(w.eval('JSON.stringify(amReturnCalc("יוסף","רחל",1,true))'));
  chk(r1.rem>=1&&r1.rem<=7&&!!r1.ans,'ישוב הבעל: שארית 1-7 ותשובה');
  chk(w.eval('amMod(14,7)')===7&&w.eval('amMod(15,7)')===1,'השלכת ז׳: 14→ז, 15→א');
  // חשבון הנשואין: זוגיות
  const n1=JSON.parse(w.eval('JSON.stringify(amNisuinCalc("א","א","בד","א",false))'));
  chk(n1.hz==='זוג'&&n1.wz==='נפרד'&&/הוא ימשול בה/.test(n1.verdict),'לאיש זוג ולאשה נפרד ← הוא ימשול בה');
  const n2=JSON.parse(w.eval('JSON.stringify(amNisuinCalc("בד","א","א","א",false))'));
  chk(n2.hz==='נפרד'&&n2.wz==='זוג'&&/היא תמשול בו/.test(n2.verdict),'לאשה זוג ולאיש נפרד ← היא תמשול בו');
  const n3=JSON.parse(w.eval('JSON.stringify(amNisuinCalc("א","א","ג","א",false))'));
  chk(/בינוני/.test(n3.verdict),'לשניהם נפרד ← בינוני');
  // שתי הקריאות מוצגות בלי הכרעה
  ['amch-n','amch-m'].forEach((id,i)=>{d.getElementById(id).value=['דוד','רחל'][i];});
  d.getElementById('amch-dm').value=10;
  w.eval('runAmCholeh()');
  const o2=d.getElementById('amch-out').textContent;
  chk(/במספר גדול/.test(o2)&&/במספר קטן/.test(o2),'סימני החולים: שתי הקריאות מוצגות');
  chk(/107-108/.test((d.getElementById('s-amshort')||{}).textContent||''),'המקור נקוב');
  chk(w.eval('GROUPS.some(g=>g.tabs.some(t=>t[0]==="ibnezra"))&&GROUPS.some(g=>g.tabs.some(t=>t[0]==="amshort"))'),'שני הטאבים רשומים');

  console.log(f===0?'כל בדיקות שכבות 271-272 עברו':'נכשלו: '+f);
  process.exit(f===0?0:1);
})().catch(e=>{console.error('FATAL',e);process.exit(1);});
