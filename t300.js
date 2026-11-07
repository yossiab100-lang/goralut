// שכבה 300: פס-פסק צף + מונה שימוש פר-טאב
const {JSDOM}=require('jsdom');const fs=require('fs');
const dom=new JSDOM(fs.readFileSync('/home/claude/goralot_v24.html','utf8'),
  {runScripts:'dangerously',pretendToBeVisual:true,url:'https://x.local/'});
const w=dom.window; w.alert=()=>{}; w.print=()=>{};
(async()=>{
  await new Promise(r=>setTimeout(r,3000));
  let f=0; const d=w.document;
  const chk=(ok,m)=>{console.log((ok?'  OK ':'  !! ')+m);if(!ok)f++;};
  chk(w.eval('APP_BUILD_INFO.layer')>=300,'APP_BUILD_INFO.layer >= 300');

  w.eval('showTab("heter")'); w.eval('showTab("heter")'); w.eval('showTab("figs")');
  const u=JSON.parse(w.eval('localStorage.getItem("goral_usage")'));
  chk(u.heter&&u.heter.n>=2&&u.figs&&u.figs.n>=1&&u.heter.last>0,'goral_usage נספר: heter='+u.heter.n+', figs='+u.figs.n);

  w.eval('goTab("gen")');
  await new Promise(r=>setTimeout(r,120));
  ['m0','m1','m2','m3'].forEach((id,i)=>{d.getElementById(id).value=['1100','0110','1001','0011'][i];});
  d.getElementById('qtext').value='שאלת הפס הצף';
  w.eval('buildMap()');
  await new Promise(r=>setTimeout(r,900));
  const bar=d.getElementById('psak-bar-300');
  chk(!!bar,'הפס הצף קיים');
  chk(bar.style.display==='block','בלי IntersectionObserver הפס גלוי (נפילה-לאחור)');
  chk((bar.textContent||'').indexOf('חזרה לפסק')>=0,'כפתור חזרה לפסק');
  const vt=(d.querySelector('#verdict-box-292 .vtitle').textContent||'').trim().slice(0,25);
  chk((bar.textContent||'').indexOf(vt.slice(0,15))>=0,'הפס נושא את לשון הפסק');

  w.eval('showTab("heter")');
  chk(bar.style.display==='none','יציאה מטאב המפה מסתירה את הפס');
  w.eval('showTab("gen")');
  chk(bar.style.display==='block','חזרה לטאב המפה מחזירה אותו');

  bar.querySelector('button[aria-label="סגור"]').click();
  chk(bar.style.display==='none','✕ סוגר');

  console.log(f===0?'כל בדיקות שכבה 300 עברו':'נכשלו: '+f);
  process.exit(f===0?0:1);
})().catch(e=>{console.error('FATAL',e);process.exit(1);});
