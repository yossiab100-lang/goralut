// שכבה 269: גורל סידנא ג'עפר אלצדיק [ספר הסודות עמ' 128-145] -
// לוח ס"ד הצירופים עם הוכחת שלמות, 64 תשובות, מחשבון קוביה
const {JSDOM}=require('jsdom');const fs=require('fs');
const dom=new JSDOM(fs.readFileSync('/home/claude/goralot_v24.html','utf8'),
  {runScripts:'dangerously',pretendToBeVisual:true,url:'https://x.local/'});
const w=dom.window; w.alert=()=>{}; w.print=()=>{};
(async()=>{
  await new Promise(r=>setTimeout(r,2800));
  let f=0; const d=w.document;
  const chk=(ok,m)=>{console.log((ok?'  OK ':'  !! ')+m);if(!ok)f++;};

  const A=JSON.parse(w.eval('JSON.stringify(jafarAudit())'));
  chk(A.ok,'הוכחת השלמות: '+A.verdict);
  // עוגנים מהסריקה: פינות הלוח וצירופים מאומתים בחיתוך מוגדל
  chk(w.eval('JAFAR_COMBOS["אאא"]')===1,'אאא = 1');
  chk(w.eval('JAFAR_COMBOS["אאד"]')===4,'אאד = 4 (אומת בחיתוך כיוון)');
  chk(w.eval('JAFAR_COMBOS["דאא"]')===53,'דאא = 53 (תמונת הראי של 4)');
  chk(w.eval('JAFAR_COMBOS["דדד"]')===49,'דדד = 49');
  chk(w.eval('JAFAR_COMBOS["גגג"]')===34&&w.eval('JAFAR_COMBOS["בבב"]')===18,'גגג=34, בבב=18');
  chk(w.eval('JAFAR_COMBOS["דבא"]')===61&&w.eval('JAFAR_COMBOS["דאב"]')===64,'שורת הסיום: דבא=61, דאב=64');
  // 64 תשובות מלאות
  chk(w.eval('Object.keys(JAFAR_ANSWERS).length')===64,'64 תשובות');
  chk(w.eval('JAFAR_ANSWERS[1]').indexOf('ממון הרבה')>=0,'תשובה 1 כלשון עמ׳ 130');
  chk(w.eval('JAFAR_ANSWERS[64]').indexOf('סור מדרך רע')>=0,'תשובה 64 כלשון עמ׳ 145');
  // מחשבון
  ['jf-0','jf-1','jf-2'].forEach((id,i)=>{d.getElementById(id).value=['ד','א','א'][i];});
  w.eval('runJafar()');
  const o=d.getElementById('jafar-out').textContent;
  chk(/מספר 53/.test(o),'ד-א-א ← מספר 53');
  chk(/תשובה על מה ששאלת/.test(o),'התשובה בלשון הספר');
  // הטלה אקראית תמיד נופלת על צירוף חוקי
  let okRand=true;
  for(let t=0;t<12;t++){ w.eval('jafarRandom()');
    if(!/מספר \d+/.test(d.getElementById('jafar-out').textContent)){ okRand=false; break; } }
  chk(okRand,'12 הטלות אקראיות - כולן מפוענחות');
  chk(/128-145/.test((d.getElementById('s-jafar')||{}).textContent||''),'המקור ועמודיו נקובים');
  chk(w.eval('GROUPS.some(g=>g.tabs.some(t=>t[0]==="jafar"))'),'הטאב רשום');

  console.log(f===0?'כל בדיקות שכבה 269 עברו':'נכשלו: '+f);
  process.exit(f===0?0:1);
})().catch(e=>{console.error('FATAL',e);process.exit(1);});
