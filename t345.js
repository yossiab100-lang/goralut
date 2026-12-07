// שכבה 338: דיני הגורל בשער ההיתר (הכרעת 7.12) - תוכן, אינדקס, קאנון
const {JSDOM}=require('jsdom');const fs=require('fs');
const dom=new JSDOM(fs.readFileSync('/home/claude/goralot_v24.html','utf8'),
  {runScripts:'dangerously',pretendToBeVisual:true,url:'https://x.local/'});
const w=dom.window; w.alert=()=>{}; w.print=()=>{};
(async()=>{
  await new Promise(r=>setTimeout(r,3000));
  let f=0; const chk=(ok,m)=>{console.log((ok?'  OK ':'  !! ')+m);if(!ok)f++;};
  chk(w.eval('APP_BUILD_INFO.layer')>=338,'layer >= 338');
  const d=w.document.getElementById('heter-dinim');
  chk(!!d,'סעיף דיני הגורל קיים בשער ההיתר');
  const h=d?d.innerHTML:'';
  ['חוות יאיר','חיים שאל','גורל הגר"א','ספר חסידים','אריה לוין','יביע אומר'].forEach(k=>
    chk(h.indexOf(k)>=0,'בסעיף: '+k));
  chk(h.indexOf('תקצירי מערכת')>=0,'מסומן ⚙ תקציר, לא לשון ספר');
  chk(h.indexOf('טרם אומת מול הדפוס')>=0,'דרגות הפריטים מסומנות');
  const units=JSON.parse(JSON.stringify(w.eval('buildContentIndex287()')));
  const din=units.filter(u=>u.g==='שער ההיתר - דיני הגורל');
  chk(din.length===4,'4 יחידות דיני הגורל באינדקס ('+din.length+')');
  const sn=w.eval('JSON.stringify(srcNormAudit301())');
  chk(JSON.parse(sn).ok===true,'אודיט נרמול המקורות ירוק (הקאנון הורחב)');
  const aud=w.eval('typeof runAllAudits285==="function"?runAllAudits285():"אין"');
  chk(String(aud).indexOf('נכשל')<0,'runAllAudits285 ירוק');
  console.log(f===0?'כל בדיקות שכבה 338 עברו':'נכשלו: '+f);
  process.exit(f===0?0:1);
})().catch(e=>{console.error('FATAL',e);process.exit(1);});
