// שכבה 302: גרף הידע - טענות, שאילתה דו-קפיצתית, סתירות, כיסוי
const {JSDOM}=require('jsdom');const fs=require('fs');
const dom=new JSDOM(fs.readFileSync('/home/claude/goralot_v24.html','utf8'),
  {runScripts:'dangerously',pretendToBeVisual:true,url:'https://x.local/'});
const w=dom.window; w.alert=()=>{}; w.print=()=>{};
(async()=>{
  await new Promise(r=>setTimeout(r,3000));
  let f=0;
  const chk=(ok,m)=>{console.log((ok?'  OK ':'  !! ')+m);if(!ok)f++;};
  chk(w.eval('APP_BUILD_INFO.layer')>=302,'APP_BUILD_INFO.layer >= 302');

  const G=w.eval('buildGraph302()');
  chk(G.claims.length>=140,'מספר הטענות: '+G.claims.length);
  const nr=JSON.parse(w.eval('JSON.stringify(buildGraph302().claims.filter(c=>c.s==="fig:0111"&&c.r==="מזל"))'));
  chk(nr.length===2&&nr.some(c=>c.v==='דגים')&&nr.some(c=>/קשת/.test(c.v)&&c.status==='מסורת חלופית'),
    'נשוא ראש: דגים (קנון) + קשת (מסורת חלופית)');
  const pr=JSON.parse(w.eval('JSON.stringify(buildGraph302().claims.filter(c=>c.r.indexOf("פסק-בבית-")===0&&c.book).slice(0,5))'));
  chk(pr.length===5&&pr.every(c=>c.book),'פסקי בתים עם ספר קנוני ('+(pr[0]&&pr[0].book)+')');
  const q=JSON.parse(w.eval('JSON.stringify(graphQuery302("מאדים",[2,8]))'));
  chk(q.length>=2&&q.every(x=>[2,8].includes(x.house)),'שאילתת מאדים בבתים 2/8: '+q.length+' פסקים');
  chk(q.some(x=>x.fig==='אדום'),'אדום (צורת מאדים) בתוצאות');
  const qAll=JSON.parse(w.eval('JSON.stringify(graphQuery302("מאדים",[]))'));
  chk(qAll.length>q.length,'בלי סינון בתים - יותר תוצאות ('+qAll.length+')');
  const a=JSON.parse(w.eval('JSON.stringify(graphContraAudit302())'));
  chk(a.ok===true,'סתירות: '+a.verdict);
  const fake=w.eval('(function(){ var G=buildGraph302(); G.claims.push({s:"fig:0111",r:"כוכב",v:"מאדים",book:null,srcs:[],status:"מוסכם"}); var r=graphContraAudit302(); G.claims.pop(); KG302=null; return r.ok; })()');
  chk(fake===false,'טענה סותרת לא-מסומנת נתפסת (אימות שלילי)');
  const cov=JSON.parse(w.eval('JSON.stringify(graphCoverage302())'));
  chk(cov.covered===64&&cov.total===256,'כיסוי צורה-בית: '+cov.covered+'/256');
  const ra=w.eval('runAllAudits285()');
  chk(ra.ok===true&&ra.results.length>=11,'הרשם: '+ra.results.length+' אודיטים ירוקים');

  console.log(f===0?'כל בדיקות שכבה 302 עברו':'נכשלו: '+f);
  process.exit(f===0?0:1);
})().catch(e=>{console.error('FATAL',e);process.exit(1);});
