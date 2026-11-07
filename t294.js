// שכבה 294: תיקוני דפוס - שבירה, details, כותרת הכרטיס
const {JSDOM}=require('jsdom');const fs=require('fs');
const SRC=fs.readFileSync('/home/claude/goralot_v24.html','utf8');
const dom=new JSDOM(SRC,{runScripts:'dangerously',pretendToBeVisual:true,url:'https://x.local/'});
const w=dom.window; w.alert=()=>{}; w.print=()=>{};
(async()=>{
  await new Promise(r=>setTimeout(r,3000));
  let f=0; const d=w.document;
  const chk=(ok,m)=>{console.log((ok?'  OK ':'  !! ')+m);if(!ok)f++;};

  chk(w.eval('APP_BUILD_INFO.layer')>=294,'APP_BUILD_INFO.layer >= 294');

  // בונים מפה ופותחים תצוגת הדפסה
  ['m0','m1','m2','m3'].forEach((id,i)=>{d.getElementById(id).value=['1100','0110','1001','0011'][i];});
  d.getElementById('qtext').value='בדיקת הדפסה';
  w.eval('buildMap()');
  await new Promise(r=>setTimeout(r,200));
  w.eval('printReport()');
  await new Promise(r=>setTimeout(r,400));

  // 1. בלוק השבירה הוזרק ל-print-css
  const css=(d.getElementById('print-css')||{}).textContent||'';
  chk(css.indexOf('break-inside:avoid')>=0,'כללי break-inside קיימים');
  chk(css.indexOf('#print-layer .rpt-title{break-after:avoid')>=0,'כותרת סעיף לא נקרעת מהתוכן');
  chk(css.indexOf('thead{display:table-header-group}')>=0,'thead חוזר בכל עמוד');
  chk(css.indexOf('orphans:3')>=0,'orphans/widows');

  // 2. beforeprint פותח את כל ה-details ומשחזר
  const layer=d.getElementById('print-layer');
  chk(!!layer,'שכבת ההדפסה נפתחה');
  const dets=layer.querySelectorAll('details');
  let closedBefore=0; dets.forEach(x=>{ if(!x.open) closedBefore++; });
  w.window===undefined; // noop
  w.dispatchEvent(new w.Event('beforeprint'));
  let closedAfter=0; dets.forEach(x=>{ if(!x.open) closedAfter++; });
  chk(dets.length>0&&closedAfter===0,'beforeprint פותח את כל ה-details ('+dets.length+', היו סגורים: '+closedBefore+')');
  w.dispatchEvent(new w.Event('afterprint'));
  let closedRestored=0; dets.forEach(x=>{ if(!x.open) closedRestored++; });
  chk(closedRestored===closedBefore,'afterprint משחזר את המצב ('+closedRestored+')');

  // 3. כותרת הדפסת הדוח נשארת, והכרטיס מקבל כותרת משלו
  chk((layer.textContent||'').indexOf('דוח גורל החול')>=0,'כותרת הדוח בתצוגת ההדפסה');
  w.eval("document.getElementById('print-layer').remove();document.body.classList.remove('printing');");
  w.eval('printGoralCard()');
  await new Promise(r=>setTimeout(r,350));
  const layer2=d.getElementById('print-layer');
  const h2s=[...layer2.querySelectorAll('h2')].map(x=>x.textContent.trim());
  chk(h2s.some(t=>t.indexOf('כרטיס גורל החול')>=0),'הכרטיס: הכותרת "כרטיס גורל החול"');
  chk(!h2s.some(t=>t==='📜 דוח גורל החול'),'אין עוד כותרת "דוח" כפולה מעל הכרטיס');

  console.log(f===0?'כל בדיקות שכבה 294 עברו':'נכשלו: '+f);
  process.exit(f===0?0:1);
})().catch(e=>{console.error('FATAL',e);process.exit(1);});
