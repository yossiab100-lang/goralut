// שכבה 293: מגע - pointer:coarse, כותרת 920, פופאובר title
const {JSDOM}=require('jsdom');const fs=require('fs');
const SRC=fs.readFileSync('/home/claude/goralot_v24.html','utf8');
const dom=new JSDOM(SRC,{runScripts:'dangerously',pretendToBeVisual:true,url:'https://x.local/'});
const w=dom.window; w.alert=()=>{}; w.print=()=>{};
w.matchMedia=function(q){ return {matches:String(q).indexOf('coarse')>=0, media:q,
  addListener:function(){},removeListener:function(){},addEventListener:function(){},removeEventListener:function(){}}; };
(async()=>{
  await new Promise(r=>setTimeout(r,3000));
  let f=0; const d=w.document;
  const chk=(ok,m)=>{console.log((ok?'  OK ':'  !! ')+m);if(!ok)f++;};

  chk(w.eval('APP_BUILD_INFO.layer')>=293,'APP_BUILD_INFO.layer >= 293');

  // 1. ה-CSS קיים
  chk(SRC.indexOf('@media (pointer: coarse)')>=0,'בלוק pointer:coarse קיים');
  chk(/@media \(pointer: coarse\)\{[^}]*\n\s*button, \.tb, \.grp\{ min-height:44px; \}/.test(SRC),'יעדי מגע 44px גם לניווט');
  chk(SRC.indexOf('.hdr h1, .hdr p{ max-width:920px')>=0,'טקסט הכותרת מוגבל ל-920px');

  // 2. פופאובר: אלמנט לא-אינטראקטיבי עם title
  const host=d.createElement('div');
  host.setAttribute('title','נשוא ראש בבית ז [יש״א ברכה עמ׳ כ]');
  host.textContent='תא';
  d.body.appendChild(host);
  host.dispatchEvent(new w.MouseEvent('click',{bubbles:true}));
  const pop=d.getElementById('tt-pop-293');
  chk(!!pop&&pop.style.display==='block','לחיצה פותחת פופאובר');
  chk(!!pop&&pop.textContent.indexOf('נשוא ראש')>=0,'הפופאובר מציג את תוכן ה-title');

  // 3. רכיב אינטראקטיבי עם title - לא נוגעים
  const btn=d.createElement('button');
  btn.setAttribute('title','כפתור עם הסבר'); btn.textContent='x';
  d.body.appendChild(btn);
  pop.textContent='לפני';
  btn.dispatchEvent(new w.MouseEvent('click',{bubbles:true}));
  chk(pop.textContent==='לפני','לחיצה על כפתור לא משנה את הפופאובר');

  // 4. לחיצה בלי title מסתירה
  const plain=d.createElement('div'); plain.textContent='ריק'; d.body.appendChild(plain);
  plain.dispatchEvent(new w.MouseEvent('click',{bubbles:true}));
  chk(pop.style.display==='none','לחיצה במקום אחר סוגרת את הפופאובר');

  // 5. בעכבר (לא coarse) - אין פופאובר
  w.matchMedia=function(q){ return {matches:false, media:q,addListener:function(){},removeListener:function(){},addEventListener:function(){},removeEventListener:function(){}}; };
  host.dispatchEvent(new w.MouseEvent('click',{bubbles:true}));
  chk(pop.style.display==='none','בעכבר הפופאובר לא נפתח (hover עובד שם ממילא)');

  console.log(f===0?'כל בדיקות שכבה 293 עברו':'נכשלו: '+f);
  process.exit(f===0?0:1);
})().catch(e=>{console.error('FATAL',e);process.exit(1);});
