// בדיקת תוצר הפרוד: public/index.html (תוצר build_share הממוזער)
const {JSDOM}=require('jsdom');const fs=require('fs');
const dom=new JSDOM(fs.readFileSync('/home/claude/public/index.html','utf8'),
  {runScripts:'dangerously',pretendToBeVisual:true,url:'https://x.local/'});
const w=dom.window; w.alert=()=>{}; w.print=()=>{};
(async()=>{
  await new Promise(r=>setTimeout(r,3500));
  let f=0; const chk=(ok,m)=>{console.log((ok?'  OK ':'  !! ')+m);if(!ok)f++;};
  chk(w.eval('typeof APP_BUILD_INFO==="object"'),'APP_BUILD_INFO קיים');
  chk(w.eval('typeof SHARE_INFO!=="undefined"'),'SHARE_INFO (תוצר share) קיים');
  const aud=w.eval('typeof runAllAudits285==="function"?runAllAudits285():"אין"');
  chk(String(aud).indexOf('נכשל')<0 && aud!=='אין','runAllAudits285 ירוק בתוצר הממוזער');
  chk(w.eval('typeof goodHoursAudit==="function"&&goodHoursAudit().ok===true'),'goodHoursAudit סוגר');
  // מנועים ראשיים מופעלים בפועל
  const compat=w.eval(`(function(){var a=document.getElementById('d1'),b=document.getElementById('d2');
    if(!a||!b)return 'אין קלטים'; a.value='1990-04-01'; b.value='1992-08-01';
    calcCompat(); var t=document.getElementById('cr-title'); return t?t.textContent:'אין פלט';})()`);
  chk(compat&&compat!=='אין פלט'&&compat!=='אין קלטים','calcCompat מפיק פלט: '+String(compat).slice(0,30));
  const heter=w.eval(`(function(){var d=document.createElement('div');d.id='hp';document.body.appendChild(d);
    if(typeof heterCheck!=='function')return 'אין'; heterCheck('האם כדאי לי לקנות בית','hp');
    return document.getElementById('hp').innerHTML.length;})()`);
  chk(heter>50,'heterCheck מפיק פלט ('+heter+' תווים)');
  const hour=w.eval('typeof liveHourPlanet==="function"?JSON.stringify(liveHourPlanet()).slice(0,60):"אין"');
  chk(hour!=='אין','liveHourPlanet חי: '+hour);
  // הטלת גורל מלאה: 16 שורות אקראיות דרך המנוע
  const cast=w.eval(`(function(){
    if(typeof castFullGoral==='function'){var r=castFullGoral();return r?'castFullGoral':null;}
    if(typeof buildChart==='function'){return 'buildChart';}
    if(typeof genRandomLot==='function'){genRandomLot();return 'genRandomLot';}
    return null;})()`);
  console.log('  (מנוע הטלה: '+cast+')');
  // ניטרול שרידים: אין את השם הפרטי בדוגמאות
  const src=fs.readFileSync('/home/claude/public/index.html','utf8');
  chk(src.indexOf('למשל: יוסי')<0,'אין שרידים אישיים בדוגמאות');
  console.log(f===0?'תוצר הפרוד תקין':'נכשלו: '+f);
  process.exit(f===0?0:1);
})().catch(e=>{console.error('FATAL',e);process.exit(1);});
