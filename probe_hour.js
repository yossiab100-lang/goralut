// חקירת פער שעת-הכוכב: כל המנועים ברגע נעוץ 17.11.2026 13:06 ירושלים
const {JSDOM}=require('jsdom');const fs=require('fs');
const dom=new JSDOM(fs.readFileSync('/home/claude/goralot_v24.html','utf8'),
  {runScripts:'dangerously',pretendToBeVisual:true,url:'https://x.local/'});
const w=dom.window; w.alert=()=>{}; w.print=()=>{};
(async()=>{
  await new Promise(r=>setTimeout(r,3000));
  // נעיצת השעון: 2026-11-17T11:06:00Z = 13:06 ירושלים (UTC+2, שעון חורף)
  w.eval(`
    (function(){
      var RealDate=Date;
      var PIN=RealDate.UTC(2026,10,17,11,6,0);
      function PinDate(...a){ if(a.length===0) return new RealDate(PIN); return new RealDate(...a); }
      PinDate.prototype=RealDate.prototype;
      PinDate.now=function(){return PIN;};
      PinDate.UTC=RealDate.UTC; PinDate.parse=RealDate.parse;
      window.__RealDate=RealDate; window.Date=PinDate;
    })();
  `);
  const J=s=>{try{return w.eval('JSON.stringify(('+s+'))');}catch(e){return 'ERR:'+e.message;}};
  console.log('TZ של הקונטיינר:', process.env.TZ||'(ברירת מחדל)');
  console.log('jerusalemNow:', J('(function(){var d=jerusalemNow();return d.getDay()+" "+d.getHours()+":"+d.getMinutes();})()'));
  console.log('HOUR_METHOD:', J('typeof HOUR_METHOD!=="undefined"?HOUR_METHOD:"אין"'),
              'SEASONAL_HOURS:', J('typeof SEASONAL_HOURS!=="undefined"?SEASONAL_HOURS:"אין"'));
  console.log('castPlace:', J('castPlace()'));
  console.log('winterClockActive(now):', J('winterClockActive(jerusalemNow())'));
  console.log('--- מנועי עכשיו ---');
  console.log('prayerMoment:', J('(function(){var m=prayerMoment();return {dow:m.dow,isNight:m.isNight,hourNum:m.hourNum,hrPl:m.hrPl,hrAngel:m.hrAngel};})()'));
  console.log('liveHourPlanet:', J('liveHourPlanet()'));
  console.log('seasonalHourOf(now,true):', J('(function(){var s=seasonalHourOf(jerusalemNow(),true);return s?{dow:s.dow,isNight:s.isNight,hourNum:s.hourNum,hrPl:s.hrPl,hourLenMin:s.hourLenMin,agree:s.agree,fixed:s.fixed,txt:s.txt}:null;})()'));
  console.log('castHourMoment (לוח ריק=עכשיו):', J('(function(){var dv=document.getElementById("dt-date"),tv=document.getElementById("dt-time");if(dv)dv.value="";if(tv)tv.value="";var c=castHourMoment();return {dow:c.dow,isNight:c.isNight,hourNum:c.hourNum,hrPl:c.hrPl,seasonal:c.seasonal,src:c.src};})()'));
  console.log('reportHourPlanet:', J('reportHourPlanet()'));
  console.log('currentHrPlanet (גלובלי):', J('currentHrPlanet'));
  console.log('hourDriftAudit:', J('hourDriftAudit().verdict'));
  console.log('hourSyncAudit263:', J('(function(){var a=hourSyncAudit263();return a&&a.verdict?a.verdict:a;})()'));
  console.log('--- לוח HT יום ג׳ (ri=5) ---');
  console.log('HT[5].h:', J('HT[5].h'));
  console.log('planetOfHour(2,8,false):', J('typeof planetOfHour==="function"?planetOfHour(2,8,false):"אין"'),
              ' planetOfHour(2,7,false):', J('typeof planetOfHour==="function"?planetOfHour(2,7,false):"אין"'));
  console.log('--- לוח הטלה נעוץ 13:06 ---');
  console.log(J('(function(){var dv=document.getElementById("dt-date"),tv=document.getElementById("dt-time");dv.value="2026-11-17";tv.value="13:06";if(typeof updateDtInfo==="function")updateDtInfo();var c=castHourMoment();return {cast:{hourNum:c.hourNum,hrPl:c.hrPl,seasonal:c.seasonal},dtHrpl:document.getElementById("dt-hrpl").textContent,dtHrang:document.getElementById("dt-hrang").textContent,globalAfter:currentHrPlanet};})()'));
  console.log('--- לוח הטלה נעוץ 12:40 ---');
  console.log(J('(function(){var dv=document.getElementById("dt-date"),tv=document.getElementById("dt-time");dv.value="2026-11-17";tv.value="12:40";if(typeof updateDtInfo==="function")updateDtInfo();var c=castHourMoment();return {cast:{hourNum:c.hourNum,hrPl:c.hrPl,seasonal:c.seasonal},dtHrpl:document.getElementById("dt-hrpl").textContent,dtHrang:document.getElementById("dt-hrang").textContent,globalAfter:currentHrPlanet};})()'));
  console.log('--- סריקת היום 17.11: היכן הקבועה והזמנית חולקות ---');
  for(let h=6;h<=17;h++)for(const mn of [0,30]){
    const hm=(h<10?'0':'')+h+':'+(mn<10?'0':'')+mn;
    const r=J(`(function(){var dv=document.getElementById("dt-date"),tv=document.getElementById("dt-time");dv.value="2026-11-17";tv.value="${hm}";var c=castHourMoment();var fx=(function(){var hr=${h};var hidx=hr-6;var ri=2*2+1;return {hn:hidx+1,pl:HT[ri].h[hidx]};})();return (c.hourNum!==fx.hn||c.hrPl!==fx.pl)?("${hm} זמנית:"+c.hourNum+" "+c.hrPl+" | קבועה:"+fx.hn+" "+fx.pl):null;})()`);
    if(r!=='null') console.log(' פער', r);
  }
  process.exit(0);
})().catch(e=>{console.error('FATAL',e);process.exit(1);});
