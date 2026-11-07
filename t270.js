// שכבה 270: גורל ל"ב נתיבות [ספר הסודות עמ' 217-232] - ל"ב תשובות הצב"י
const {JSDOM}=require('jsdom');const fs=require('fs');
const dom=new JSDOM(fs.readFileSync('/home/claude/goralot_v24.html','utf8'),
  {runScripts:'dangerously',pretendToBeVisual:true,url:'https://x.local/'});
const w=dom.window; w.alert=()=>{}; w.print=()=>{};
(async()=>{
  await new Promise(r=>setTimeout(r,2800));
  let f=0; const d=w.document;
  const chk=(ok,m)=>{console.log((ok?'  OK ':'  !! ')+m);if(!ok)f++;};

  const A=JSON.parse(w.eval('JSON.stringify(lbNetAudit())'));
  chk(A.ok,'שלמות: '+A.verdict);
  // סדר הדמויות כבספר
  chk(w.eval('LBNET[0].mz')==='טלה'&&w.eval('LBNET[1].who')==='נמרוד','פתיחה: א-טלה, ב-נמרוד/שור');
  chk(w.eval('LBNET[15].who').indexOf('דוד')===4-4&&w.eval('LBNET[15].gate')==='שער הצלחה','ט״ז: דוד המלך, שער הצלחה');
  chk(w.eval('LBNET[31].who').indexOf('יהושע')>=0&&w.eval('LBNET[31].gate')==='שער חיים','ל״ב: יהושע בן נון, שער חיים');
  chk(w.eval('LBNET.filter(x=>x.gate).length')>=10,'שמות השערים נשמרו ('+w.eval('LBNET.filter(x=>x.gate).length')+')');
  // ממשק
  w.eval('lbNetFill()');
  chk(d.getElementById('lb-sel').options.length===32,'32 אפשרויות בבורר');
  d.getElementById('lb-sel').value='8';
  w.eval('runLbNet()');
  const o=d.getElementById('lbnet-out').textContent;
  chk(/יצחק/.test(o)&&/עקרב/.test(o),'מזל ח׳: יצחק/עקרב');
  chk(/כמו שנמלט יצחק מן השחיטה/.test(o),'לשון הספר נמסרת');
  let okR=true;
  for(let t=0;t<8;t++){ w.eval('lbNetRandom()');
    if(!/מזל .+ - מזל/.test(d.getElementById('lbnet-out').textContent)){ okR=false; break; } }
  chk(okR,'8 הגרלות - כולן תקינות');
  chk(/217-232/.test((d.getElementById('s-lbnet')||{}).textContent||''),'המקור ועמודיו נקובים');
  chk(w.eval('GROUPS.some(g=>g.tabs.some(t=>t[0]==="lbnet"))'),'הטאב רשום');

  console.log(f===0?'כל בדיקות שכבה 270 עברו':'נכשלו: '+f);
  process.exit(f===0?0:1);
})().catch(e=>{console.error('FATAL',e);process.exit(1);});
