// חקירה ב': לוח הטלה עם calcDatetime, חלון המחלוקת קבועה/זמנית ב-17.11, וצרכני הגלובלי
const {JSDOM}=require('jsdom');const fs=require('fs');
const dom=new JSDOM(fs.readFileSync('/home/claude/goralot_v24.html','utf8'),
  {runScripts:'dangerously',pretendToBeVisual:true,url:'https://x.local/'});
const w=dom.window; w.alert=()=>{}; w.print=()=>{};
(async()=>{
  await new Promise(r=>setTimeout(r,3000));
  w.eval(`(function(){var RD=Date;var PIN=RD.UTC(2026,10,17,11,6,0);
    function PD(...a){if(a.length===0)return new RD(PIN);return new RD(...a);}
    PD.prototype=RD.prototype;PD.now=function(){return PIN;};PD.UTC=RD.UTC;PD.parse=RD.parse;
    window.Date=PD;})();`);
  const J=s=>{try{return w.eval('JSON.stringify(('+s+'))');}catch(e){return 'ERR:'+e.message;}};
  console.log('--- לוח הטלה 12:40 דרך calcDatetime ---');
  console.log(J('(function(){document.getElementById("dt-date").value="2026-11-17";document.getElementById("dt-time").value="12:40";calcDatetime();var c=castHourMoment();return {cast:{hourNum:c.hourNum,hrPl:c.hrPl,seasonal:c.seasonal},panel:{hrpl:document.getElementById("dt-hrpl").textContent,hrang:document.getElementById("dt-hrang").textContent},globalAfter:currentHrPlanet};})()'));
  console.log('--- לוח הטלה 13:06 דרך calcDatetime ---');
  console.log(J('(function(){document.getElementById("dt-time").value="13:06";calcDatetime();var c=castHourMoment();return {cast:{hourNum:c.hourNum,hrPl:c.hrPl},panel:{hrpl:document.getElementById("dt-hrpl").textContent,hrang:document.getElementById("dt-hrang").textContent},globalAfter:currentHrPlanet};})()'));
  console.log('--- חלון המחלוקת קבועה מול זמנית, 17.11, כל 10 דקות ---');
  const rows=JSON.parse(J(`(function(){var out=[];for(var h=6;h<=17;h++)for(var m=0;m<60;m+=10){
    var d=new Date(2026,10,17,h,m);var s=seasonalHourOf(d,true);if(!s)continue;
    var hidx=h-6;var fx={hn:hidx+1,pl:HT[5].h[hidx]};
    if(s.hourNum!==fx.hn||s.hrPl!==fx.pl)out.push(((h<10?"0":"")+h+":"+(m<10?"0":"")+m)+" זמנית:"+s.hourNum+" "+s.hrPl+" | קבועה:"+fx.hn+" "+fx.pl);
  }return out;})()`));
  rows.forEach(r=>console.log(' פער', r));
  if(!rows.length) console.log(' (אין פער בכל היום)');
  console.log('--- זריחת 17.11 ושעה זמנית 7/8: גבולות ---');
  console.log(J('(function(){var s=seasonalHourOf(new Date(2026,10,17,12,30),true);return s?{hourNum:s.hourNum,hrPl:s.hrPl,len:s.hourLenMin,agree:s.agree,fixed:s.fixed}:null;})()'));
  process.exit(0);
})().catch(e=>{console.error('FATAL',e);process.exit(1);});
