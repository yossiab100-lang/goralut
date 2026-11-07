// שכבה 299: המפה הקודמת באותו עניין
const {JSDOM}=require('jsdom');const fs=require('fs');
const dom=new JSDOM(fs.readFileSync('/home/claude/goralot_v24.html','utf8'),
  {runScripts:'dangerously',pretendToBeVisual:true,url:'https://x.local/'});
const w=dom.window; w.alert=()=>{}; w.print=()=>{};
(async()=>{
  await new Promise(r=>setTimeout(r,3000));
  let f=0; const d=w.document;
  const chk=(ok,m)=>{console.log((ok?'  OK ':'  !! ')+m);if(!ok)f++;};
  chk(w.eval('APP_BUILD_INFO.layer')>=299,'APP_BUILD_INFO.layer >= 299');

  const setM=(ms)=>['m0','m1','m2','m3'].forEach((id,i)=>{d.getElementById(id).value=ms[i];});
  setM(['1100','0110','1001','0011']);
  d.getElementById('qtext').value='האם לקנות את הדירה ברחובות';
  w.eval('buildMap()');
  await new Promise(r=>setTimeout(r,150));
  const rem1=(d.getElementById('map-reminder').textContent||'');
  chk(rem1.indexOf('המפה הקודמת')<0,'בשאלה חדשה אין השוואה');

  setM(['1000','0110','1001','0011']);
  d.getElementById('qtext').value='האם לקנות את הדירה ברחובות';
  w.eval('buildMap()');
  await new Promise(r=>setTimeout(r,150));
  const rem2=(d.getElementById('map-reminder').textContent||'');
  chk(rem2.indexOf('המפה הקודמת באותו עניין')>=0,'השאלה החוזרת מציגה את הקודמת');
  chk(rem2.indexOf('אמא א׳')>=0&&rem2.indexOf('←')>=0,'אמא א׳ שהשתנתה מסומנת');
  chk(rem2.indexOf('טרם חלפו 40 יום')>=0,'אזהרת 40 הימים מופיעה');
  chk(/פסק:|ניקוד/.test(rem2),'הפסק הקודם מוצג');

  setM(['1000','0110','1001','0011']);
  w.eval('buildMap()');
  await new Promise(r=>setTimeout(r,150));
  chk((d.getElementById('map-reminder').textContent||'').indexOf('זהות לקודמת')>=0,'אמהות זהות מדווחות ככאלה');

  d.getElementById('qtext').value='האם הנסיעה לצפון תצליח';
  w.eval('buildMap()');
  await new Promise(r=>setTimeout(r,150));
  chk((d.getElementById('map-reminder').textContent||'').indexOf('המפה הקודמת')<0,'שאלה אחרת - בלי השוואה');

  console.log(f===0?'כל בדיקות שכבה 299 עברו':'נכשלו: '+f);
  process.exit(f===0?0:1);
})().catch(e=>{console.error('FATAL',e);process.exit(1);});
