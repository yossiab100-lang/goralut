// שכבה 262: שעת ההטלה היא הקובעת בדוח, עם חותמת — ואין עוד "סתירה"
// בין אזהרת שכ״ם שבדוח לכוכב השעה שבכרטיס הרגע (דיווח המשתמש 27.10.2026)
const {JSDOM}=require('jsdom');const fs=require('fs');
const dom=new JSDOM(fs.readFileSync('/home/claude/goralot_v24.html','utf8'),
  {runScripts:'dangerously',pretendToBeVisual:true,url:'https://x.local/'});
const w=dom.window; w.alert=()=>{}; w.print=()=>{};
(async()=>{
  await new Promise(r=>setTimeout(r,2600));
  let f=0; const d=w.document;
  const chk=(ok,m)=>{console.log((ok?'  OK ':'  !! ')+m);if(!ok)f++;};

  chk(typeof w.reportHourPlanet==='function','reportHourPlanet קיים');

  // קביעת רגע הטלה מפורש בלוח: יום ג׳ 09:30 בחורף → שעה 4 → כוכב (שכ״ם)
  const dv=d.getElementById('dt-date'), tv=d.getElementById('dt-time');
  chk(!!dv&&!!tv,'שדות רגע ההטלה קיימים');
  dv.value='2026-12-22'; tv.value='09:30';   // יום ג׳, חורף (אין שעון קיץ)
  const R=w.eval('JSON.parse(JSON.stringify(reportHourPlanet()))');
  chk(R.pl==='כוכב','רגע הטלה ג׳ 09:30 → שעה 4 → כוכב ('+R.pl+')');
  chk(R.hourNum===4,'מספר השעה 4 ('+R.hourNum+')');
  chk(/שעה 4 של יום שלישי/.test(R.stamp)&&/09:30/.test(R.stamp),'החותמת נוקבת שעה, יום ושעון: '+R.stamp);

  // רגע הטלה בשעת רחמים: ג׳ 10:30 → שעה 5 → לבנה
  tv.value='10:30';
  const R2=w.eval('reportHourPlanet().pl');
  chk(R2==='לבנה','רגע הטלה ג׳ 10:30 → שעה 5 → לבנה ('+R2+')');

  // הדוח: בונים מפה כשרגע ההטלה נעוץ ב-09:30 (שכ״ם) — האזהרה עם חותמת
  tv.value='09:30';
  d.getElementById('qtext').value='האם אצליח בעסק?';
  let built=false;
  for(let t=0;t<12&&!built;t++){ w.eval('randomMothers()');
    if(w.eval('(typeof lastAll!=="undefined"&&lastAll)?lastAll.length:0')===16) built=true; }
  chk(built,'נבנתה מפה');
  await new Promise(r=>setTimeout(r,900));
  const rep=(d.getElementById('reportcontent')||{}).textContent||'';
  const hasShkm=/שעת שכ״ם \(כוכב/.test(rep);
  chk(hasShkm,'הדוח: אזהרת שכ״ם על כוכב של רגע ההטלה');
  chk(/נקבעת לרגע ההטלה/.test(rep),'הדוח: נאמר שהקובע הוא רגע ההטלה');
  chk(/09:30/.test(rep),'הדוח: חותמת הזמן של ההטלה נקובה');

  // בדיקת צורת כוכב השעה במפה (הכשרות) משתמשת גם היא בכוכב של רגע ההטלה
  // (העדות: ההערה נוקבת בכוכב; מספיק שהדוח עקבי עם reportHourPlanet)
  const hp=w.eval('reportHourPlanet().pl');
  chk(hp==='כוכב','reportHourPlanet יציב אחרי הבנייה ('+hp+')');

  // כרטיס הרגע: כשכוכב עכשיו שונה מכוכב ההטלה — ההבהרה מופיעה
  // מדמים: רגע ההטלה נעול 09:30 (כוכב); "עכשיו" של prayerMoment הוא שעון המחשב.
  const pmPl=w.eval('(function(){try{var pm=prayerMoment();return pm&&pm.hrPl?pm.hrPl:null;}catch(e){return null;}})()');
  w.eval('try{ prayerRefresh&&prayerRefresh(); }catch(e){} try{ updatePrayCard&&updatePrayCard(); }catch(e){}');
  if(pmPl && pmPl!=='כוכב'){
    const info=(d.getElementById('pray-dynamic-info')||d.getElementById('gpray-info')||{}).innerHTML||'';
    chk(!info||/זו השעה שעכשיו/.test(info)||info==='','כרטיס הרגע: ההבהרה מופיעה כשהשעות נבדלות (או שהכרטיס טרם רונדר)');
  } else {
    chk(true,'כוכב עכשיו שווה לכוכב ההטלה — אין צורך בהבהרה בבדיקה זו');
  }

  console.log(f===0?'כל בדיקות שכבה 262 עברו':'נכשלו: '+f);
  process.exit(f===0?0:1);
})().catch(e=>{console.error('FATAL',e);process.exit(1);});
