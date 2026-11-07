// t243new - אימות עקביות PLANET_FIGURE_INTERP (שוחזר 7.11; החליף את t243 ו-
// t_internal_consistency שאבדו - גרסאות הצרופות קדמו לתיקונים המאוחרים).
// מקפיא את 112 התאים כפי שהם בגרסה המאומתת (אחרי תיקוני שכבה 243 ללשון
// יש״א ברכה המודפסת): checksum קפוא, מבנה 7 כוכבים, מפתחות-צורה תקפים,
// כל תא נושא את שם כוכבו, ושני התאים הידועים עם "בכב״ב" מתועדים במפורש.
const {JSDOM}=require('jsdom');const fs=require('fs');
const dom=new JSDOM(fs.readFileSync('/home/claude/goralot_v24.html','utf8'),
  {runScripts:'dangerously',pretendToBeVisual:true,url:'https://x.local/'});
const w=dom.window; w.alert=()=>{}; w.print=()=>{};
const CHECKSUM='365374562|10002'; // hash|אורך JSON, הוקפא 7.11.2026 מהגרסה הירוקה
const KNOWN_KAVB=['שבתאי/0111','צדק/0000']; // "בכב״ב הוא רעה" - לשון הספר, מתועד ולא "מתוקן"
(async()=>{
  await new Promise(r=>setTimeout(r,3000));
  let f=0;
  const chk=(ok,m)=>{console.log((ok?'  OK ':'  !! ')+m);if(!ok)f++;};
  const P=JSON.parse(w.eval('JSON.stringify(PLANET_FIGURE_INTERP)'));

  // 1. checksum קפוא על כל 112 התאים
  const str=JSON.stringify(P);
  let h=0; for(let i=0;i<str.length;i++){ h=((h<<5)-h+str.charCodeAt(i))|0; }
  chk((h+'|'+str.length)===CHECKSUM,'checksum התאים קפוא: '+h+'|'+str.length);

  // 2. מבנה: 7 כוכבים, 112 תאים, מפתחות-צורה תקפים
  const PLANETS=['חמה','לבנה','שבתאי','צדק','מאדים','נוגה','כוכב'];
  chk(PLANETS.every(p=>!!P[p])&&Object.keys(P).length===7,'7 הכוכבים במקומם');
  let cells=0, badKey=0, empty=0, noPlanet=0;
  const FIGB=new Set(JSON.parse(w.eval('JSON.stringify(FIGS.map(function(x){return x.b;}))')).concat(['0000']));
  Object.keys(P).forEach(pl=>Object.keys(P[pl]).forEach(b=>{
    cells++;
    if(!/^[01]{4}$/.test(b)||!FIGB.has(b)) badKey++;
    const t=String(P[pl][b]||'');
    if(t.trim().length<10) empty++;
    if(t.indexOf(pl)<0) noPlanet++;
  }));
  chk(cells===112,'112 תאים ('+cells+')');
  chk(badKey===0,'כל מפתחות הצורה תקפים');
  chk(empty===0,'אין תא ריק או קצר מדי');
  // חריג ידוע אחד: נוגה/0101 פותח בלשון הספר "הצורה הי״ב נקראת ממון יוצא" בלי שם הכוכב
  chk(noPlanet<=1,'כל תא נושא את שם כוכבו (חריג ידוע אחד: נוגה/0101, לשון הספר)');

  // 3. אין הפניה לבית שאינו קיים (בית 17+ בספרות), והחריגים הידועים מתועדים
  const over=[]; const kavb=[];
  Object.keys(P).forEach(pl=>Object.keys(P[pl]).forEach(b=>{
    const t=String(P[pl][b]);
    (t.match(/בית\s+(\d+)/g)||[]).forEach(x=>{ if(parseInt(x.replace(/\D/g,''))>16) over.push(pl+'/'+b); });
    if(/בכב"ב/.test(t)) kavb.push(pl+'/'+b);
  }));
  chk(over.length===0,'אין הפניה מספרית לבית מעל 16');
  chk(JSON.stringify(kavb.sort())===JSON.stringify(KNOWN_KAVB.slice().sort()),
    'לשון "בכב״ב" מופיעה בדיוק בשני התאים הידועים: '+kavb.join(', '));

  console.log(f===0?'כל בדיקות עקביות PLANET_FIGURE_INTERP עברו':'נכשלו: '+f);
  process.exit(f===0?0:1);
})().catch(e=>{console.error('FATAL',e);process.exit(1);});
