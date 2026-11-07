// שכבה 297: לוח פקודות Ctrl+K + Enter בשדה השאלה
const {JSDOM}=require('jsdom');const fs=require('fs');
const dom=new JSDOM(fs.readFileSync('/home/claude/goralot_v24.html','utf8'),
  {runScripts:'dangerously',pretendToBeVisual:true,url:'https://x.local/'});
const w=dom.window; w.alert=()=>{}; w.print=()=>{};
(async()=>{
  await new Promise(r=>setTimeout(r,3000));
  let f=0; const d=w.document;
  const chk=(ok,m)=>{console.log((ok?'  OK ':'  !! ')+m);if(!ok)f++;};

  chk(w.eval('APP_BUILD_INFO.layer')>=297,'APP_BUILD_INFO.layer >= 297');

  // 1. goralFinderHits297 משותפת, ו-goralFinder הישן עדיין עובד
  const h=JSON.parse(w.eval('JSON.stringify(goralFinderHits297("עשיריות").map(x=>x.id))'));
  chk(h.length>=1,'goralFinderHits297("עשיריות"): '+h.length+' תוצאות');
  const h2=JSON.parse(w.eval('JSON.stringify(goralFinderHits297("עשירות").map(x=>x.id))'));
  chk(h2.length>=1,'נרמול כתיב חסר נשמר (עשירות='+h2.length+')');
  w.eval('goralFinder("זיווג")');
  chk((d.getElementById('goral-finder-out').textContent||'').length>2,'goralFinder (טאב החיפוש) עדיין מציג');

  // 2. Ctrl+K פותח, מציג תוצאות, Enter קופץ, Escape סוגר
  d.dispatchEvent(new w.KeyboardEvent('keydown',{key:'k',ctrlKey:true,bubbles:true}));
  const pal=d.getElementById('cmd-pal-297');
  chk(!!pal&&pal.style.display==='block','Ctrl+K פותח את הלוח');
  chk(pal.getAttribute('role')==='dialog','הלוח הוא dialog נגיש');
  const inp=d.getElementById('cmd-pal-in-297');
  inp.value='היתר';
  inp.dispatchEvent(new w.Event('input',{bubbles:true}));
  chk(d.getElementById('cmd-pal-out-297').querySelectorAll('button').length>=1,'הקלדה מציגה תוצאות');
  inp.dispatchEvent(new w.KeyboardEvent('keydown',{key:'Enter',bubbles:true}));
  await new Promise(r=>setTimeout(r,120));
  chk(pal.style.display==='none','Enter סוגר וקופץ');
  const on=d.querySelector('.sec.on');
  chk(!!on&&/heter/.test(on.id),'הטאב הפעיל הוא ההיתר ('+(on&&on.id)+')');
  // Escape
  d.dispatchEvent(new w.KeyboardEvent('keydown',{key:'K',ctrlKey:true,bubbles:true}));
  chk(pal.style.display==='block','Ctrl+K שוב פותח (גם K גדולה)');
  d.getElementById('cmd-pal-in-297').dispatchEvent(new w.KeyboardEvent('keydown',{key:'Escape',bubbles:true}));
  chk(pal.style.display==='none','Escape סוגר');

  // 3. Enter בשדה השאלה בונה מפה
  ['m0','m1','m2','m3'].forEach((id,i)=>{d.getElementById(id).value=['1100','0110','1001','0011'][i];});
  const qt=d.getElementById('qtext');
  qt.value='האם העסקה תצליח';
  qt.dispatchEvent(new w.KeyboardEvent('keydown',{key:'Enter',bubbles:true}));
  await new Promise(r=>setTimeout(r,250));
  chk(!!d.getElementById('verdict-box-292'),'Enter בשדה השאלה בנה מפה');

  console.log(f===0?'כל בדיקות שכבה 297 עברו':'נכשלו: '+f);
  process.exit(f===0?0:1);
})().catch(e=>{console.error('FATAL',e);process.exit(1);});
