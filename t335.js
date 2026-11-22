// שכבה 331: דף עזר כחול הים כעד - 7 מלאכי הימים אושרו, חילוף רביעי/שישי מוצג
const {JSDOM}=require('jsdom');const fs=require('fs');
const dom=new JSDOM(fs.readFileSync('/home/claude/goralot_v24.html','utf8'),
  {runScripts:'dangerously',pretendToBeVisual:true,url:'https://x.local/'});
const w=dom.window; w.alert=()=>{}; w.print=()=>{};
const sq=t=>String(t).replace(/[֑-ׇ]/g,'').replace(/[^א-ת]/g,'');
(async()=>{
  await new Promise(r=>setTimeout(r,3000));
  let f=0;
  const chk=(ok,m)=>{console.log((ok?'  OK ':'  !! ')+m);if(!ok)f++;};
  chk(w.eval('APP_BUILD_INFO.layer')>=331,'layer >= 331');
  const D=fs.readFileSync('/home/claude/srcs/daf_ezer.txt','utf8');
  const DQ=sq(D);
  // שורת המלאכים בדף
  chk(DQ.indexOf(sq('רפאל גבריאל סמא"ל מיכאל )ענאל( צדקיאל ענאל )מיכאל( קפציאל'))>=0,'שורת המלאכים בדף העזר');
  // 7 הראשיים באפליקציה = סדר הדף
  const A=JSON.parse(w.eval('JSON.stringify(DAILY_ANGELS)'));
  const mains=A.map(x=>x.main).join(' ');
  chk(mains==='רפאל גבריאל סמאל מיכאל צדקיאל ענאל קפציאל','7 מלאכי הימים הראשיים כסדר הדף');
  // החילוף מוצג
  chk(A[3].add.indexOf('(ענאל)')>=0,'רביעי: המסורת החלופית (ענאל) מוצגת');
  chk(A[5].add.indexOf('(מיכאל)')>=0,'שישי: המסורת החלופית (מיכאל) מוצגת');
  chk(A[3].add.indexOf('דף עזר')>=0&&A[5].add.indexOf('דף עזר')>=0,'המקור (דף עזר) נקוב');
  // שמות הבתים בדף תואמים לאפליקציה: בית י - המלכות והשררה "יתד יותר חזק"
  chk(DQ.indexOf(sq('בית המלכות והשררה ירום החוג יתד יותר חזק'))>=0,'בית י בדף: יתד יותר חזק');
  const aud=w.eval('typeof runAllAudits285==="function"?runAllAudits285():"אין"');
  chk(String(aud).indexOf('נכשל')<0,'runAllAudits285 ירוק');
  console.log(f===0?'כל בדיקות שכבה 331 עברו':'נכשלו: '+f);
  process.exit(f===0?0:1);
})().catch(e=>{console.error('FATAL',e);process.exit(1);});
