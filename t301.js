// שכבה 301: נרמול שמות המקורות - פרסר, טבלת כינויים, אודיט
const {JSDOM}=require('jsdom');const fs=require('fs');
const dom=new JSDOM(fs.readFileSync('/home/claude/goralot_v24.html','utf8'),
  {runScripts:'dangerously',pretendToBeVisual:true,url:'https://x.local/'});
const w=dom.window; w.alert=()=>{}; w.print=()=>{};
(async()=>{
  await new Promise(r=>setTimeout(r,3000));
  let f=0;
  const chk=(ok,m)=>{console.log((ok?'  OK ':'  !! ')+m);if(!ok)f++;};
  chk(w.eval('APP_BUILD_INFO.layer')>=301,'APP_BUILD_INFO.layer >= 301');

  const P=q=>JSON.parse(w.eval('JSON.stringify(srcParse301('+JSON.stringify(q)+',""))'));
  chk(P('ישא ברכה עמ׳ כ״א')[0].book==='יש"א ברכה','ישא ברכה -> קנוני');
  chk(P('יש״א ברכה דף ו׳')[0].book==='יש"א ברכה','יש״א ברכה -> אותו קנוני');
  chk(P('קודקס יורדי הים, חלק א׳ סעיף 4')[0].book==='קונטרס יורדי הים','קודקס -> קונטרס יורדי הים');
  chk(P('אוצרות המלאכים, עמ׳ 3')[0].book==='אוצרות מלאכים','אוצרות המלאכים -> קנוני');
  const multi=P('יורדי הים עמ׳ 26 | ישא ברכה עמ׳ קכ״ט');
  chk(multi.length===2&&multi[0].book==='קונטרס יורדי הים'&&multi[1].book==='יש"א ברכה','פיצול מקור כפול');
  chk(multi[0].pages.length===1&&multi[0].pages[0].n===26,'עמוד מספרי: 26');
  chk(multi[1].pages.length===1&&multi[1].pages[0].heb===true&&multi[1].pages[0].n===129,'עמוד גימטרי: קכ״ט=129');
  const rng=P('ספר הסודות עמ׳ 128-145');
  chk(rng[0].pages.map(x=>x.n).join(',')==='128,145','טווח עמודים: 128,145');
  const kd=JSON.parse(w.eval('JSON.stringify(srcParse301("עמ׳ 507","פסקי כדורי"))'));
  chk(kd[0].book==='נתיב אור הגנוז','עמ׳ חשוף של כדורי -> נתיב אור הגנוז (אומת בקונקורדנציה)');
  const other=P('עמ׳ 507');
  chk(other[0].book===null,'עמ׳ חשוף בלי הקשר כדורי נשאר לא-משויך (אין ניחוש)');
  chk(P('ראה כרטיס הגורל')[0].ref===true,'ראה-כרטיס מסומן כהפניה');
  const a=JSON.parse(w.eval('JSON.stringify(srcNormAudit301())'));
  chk(a.ok===true,'srcNormAudit301: '+a.verdict);
  chk(Object.keys(a.books).length>=6,'לפחות 6 ספרים קנוניים ('+Object.keys(a.books).length+')');
  const ra=w.eval('runAllAudits285()');
  chk(ra.ok===true&&ra.results.length>=10,'רשם האודיטים: '+ra.results.length+' אודיטים, כולם ירוקים');

  console.log(f===0?'כל בדיקות שכבה 301 עברו':'נכשלו: '+f);
  process.exit(f===0?0:1);
})().catch(e=>{console.error('FATAL',e);process.exit(1);});
