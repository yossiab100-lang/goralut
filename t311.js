// שכבה 311: השלמת המרת ה-rem - אפס font-size בפיקסלים בכל הקובץ
const {JSDOM}=require('jsdom');const fs=require('fs');
const src=fs.readFileSync('/home/claude/goralot_v24.html','utf8');
const dom=new JSDOM(src,{runScripts:'dangerously',pretendToBeVisual:true,url:'https://x.local/'});
const w=dom.window; w.alert=()=>{}; w.print=()=>{};
(async()=>{
  await new Promise(r=>setTimeout(r,3000));
  let f=0; const d=w.document;
  const chk=(ok,m)=>{console.log((ok?'  OK ':'  !! ')+m);if(!ok)f++;};

  chk(w.eval('APP_BUILD_INFO.layer')>=311,'APP_BUILD_INFO.layer >= 311');
  chk(!/font-size:\d+(?:\.\d+)?px/.test(src),'אפס font-size:px בכל הקובץ');
  const n=(src.match(/font-size:[\d.]+rem/g)||[]).length;
  chk(n>=2000,'כל ההצהרות ב-rem ('+n+')');

  // ההמרה שקולה: 10px=0.625rem, 11px=0.6875rem, 13px=0.8125rem
  chk(src.indexOf('font-size:0.625rem')>=0&&src.indexOf('font-size:0.6875rem')>=0,'ערכי ההמרה המדויקים במקומם');
  chk(!/font-size:0\.0+rem|font-size:rem/.test(src),'אין ערכי המרה שבורים');

  // דוח חי: סגנונות מוטבעים בתבניות נושאים rem
  d.getElementById('qtext').value='בדיקת רם';
  for(let t=0;t<12;t++){ w.eval('randomMothers()'); if(w.eval('lastAll&&lastAll.length')===16) break; }
  await new Promise(r=>setTimeout(r,1400));
  const styled=[...d.querySelectorAll('[style*="font-size"]')];
  const px=styled.filter(el=>/font-size:\s*[\d.]+px/.test(el.getAttribute('style')));
  chk(styled.length>50&&px.length===0,'ב-DOM החי: '+styled.length+' אלמנטים עם font-size, אפס ב-px');

  // והעשן של המערכת עצמה עדיין ירוק
  const ra=w.eval('runAllAudits285()');
  chk(ra.ok===true,'כל האודיטים הרשומים ירוקים');

  console.log(f===0?'כל בדיקות שכבה 311 עברו':'נכשלו: '+f);
  process.exit(f===0?0:1);
})().catch(e=>{console.error('FATAL',e);process.exit(1);});
