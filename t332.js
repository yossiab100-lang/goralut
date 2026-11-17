// שכבה 328: גורל השעה לחולה קורא את השעה החיה, לא את הגלובלי העבש
const {JSDOM}=require('jsdom');const fs=require('fs');
const dom=new JSDOM(fs.readFileSync('/home/claude/goralot_v24.html','utf8'),
  {runScripts:'dangerously',pretendToBeVisual:true,url:'https://x.local/'});
const w=dom.window; w.alert=()=>{}; w.print=()=>{};
(async()=>{
  await new Promise(r=>setTimeout(r,3000));
  let f=0;
  const chk=(ok,m)=>{console.log((ok?'  OK ':'  !! ')+m);if(!ok)f++;};
  chk(w.eval('APP_BUILD_INFO.layer')>=328,'layer >= 328');
  // השעה החיה עכשיו
  const live=JSON.parse(w.eval('JSON.stringify(liveHourPlanet())'));
  chk(!!live&&!!live.pl,'liveHourPlanet מחזיר כוכב ('+(live&&live.pl)+', שעה '+(live&&live.hourNum)+')');
  // מזהמים את הגלובלי בכוכב אחר בכוונה (כמו מפה שהוטלה בשעה קודמת)
  const PL=['שבתאי','צדק','מאדים','חמה','נוגה','כוכב','לבנה'];
  const stale=PL.find(p=>p!==live.pl);
  w.eval('currentHrPlanet='+JSON.stringify(stale));
  // מפעילים את כרטיס החולה
  const html=w.eval(`(function(){
    var s=document.getElementById('cho-mzl')||document.getElementById('choleh-sign');
    if(s&&s.options&&s.options.length) s.value=s.options[1]?s.options[1].value:s.options[0].value;
    if(typeof calcCholeh==='function') calcCholeh();
    var r=document.getElementById('choleh-result');
    return r?r.innerHTML:'';
  })()`);
  chk(html.indexOf('גורל השעה')>=0,'השכבה השנייה (גורל השעה) מוצגת');
  chk(html.indexOf('כוכב השעה כעת: '+live.pl)>=0,'מציג את השעה החיה ('+live.pl+')');
  chk(html.indexOf('כוכב השעה כעת: '+stale)<0,'אינו מציג את הגלובלי העבש ('+stale+')');
  chk(html.indexOf('שעה '+live.hourNum)>=0,'נוקב במספר השעה ('+live.hourNum+')');
  // הגלובלי נשאר גיבוי: כשאין liveHourPlanet - עדיין יש פלט
  const aud=w.eval('typeof runAllAudits285==="function"?runAllAudits285():"אין"');
  chk(String(aud).indexOf('נכשל')<0,'runAllAudits285 ירוק');
  const sync=JSON.parse(w.eval('JSON.stringify((function(){var a=hourSyncAudit263();return {verdict:a&&a.verdict?a.verdict:String(a)};})())'));
  chk(String(sync.verdict).indexOf('סנכרון מלא')>=0,'hourSyncAudit263: '+sync.verdict);
  console.log(f===0?'כל בדיקות שכבה 328 עברו':'נכשלו: '+f);
  process.exit(f===0?0:1);
})().catch(e=>{console.error('FATAL',e);process.exit(1);});
