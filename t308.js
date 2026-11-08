// שכבה 308: יומן הטלות אחיד לכל הגורלות + מסך "שנה בגורל"
const {JSDOM}=require('jsdom');const fs=require('fs');
const dom=new JSDOM(fs.readFileSync('/home/claude/goralot_v24.html','utf8'),
  {runScripts:'dangerously',pretendToBeVisual:true,url:'https://x.local/'});
const w=dom.window; w.alert=()=>{}; w.print=()=>{};
(async()=>{
  await new Promise(r=>setTimeout(r,3500));
  let f=0; const d=w.document;
  const chk=(ok,m)=>{console.log((ok?'  OK ':'  !! ')+m);if(!ok)f++;};
  const log=()=>JSON.parse(w.eval('localStorage.getItem("goralot_castlog")||"[]"'));

  chk(w.eval('APP_BUILD_INFO.layer')>=308,'APP_BUILD_INFO.layer >= 308');

  // 1. העטיפה הותקנה על כל הרצים שברשימה
  const unwrapped=JSON.parse(w.eval('JSON.stringify(Object.keys(LOTLOG308).filter(function(fn){ return typeof window[fn]!=="function"||!window[fn].__wrapped308; }))'));
  chk(unwrapped.length===0,'כל '+w.eval('Object.keys(LOTLOG308).length')+' הרצים עטופים'+(unwrapped.length?(' (חסרים: '+unwrapped.join(',')+')'):''));
  chk(w.eval('window.runNameLotCard.__wrapped308')===true,'גם runNameLotCard עטוף');

  // 2. ריצת גורל נרשמת ביומן, עם שם הכרטיס מה-UI עצמו
  const n0=log().length;
  d.getElementById('nl-cholim-f0').value='דוד';
  d.getElementById('nl-cholim-f1').value='רחל';
  d.getElementById('nl-cholim-f2').value='ראשון';
  w.eval('runNameLotCard("nl-cholim")');
  await new Promise(r=>setTimeout(r,250));
  const L1=log();
  chk(L1.length===n0+1,'ריצת כרטיס חולי נרשמה ('+L1.length+')');
  chk(L1[0]&&L1[0].lot.length>2&&!!L1[0].txt,'עם שם מה-UI ("'+(L1[0]&&L1[0].lot)+'") ותקציר');

  // 3. מניעת כפל: אותה ריצה פעמיים ברצף = רשומה אחת
  w.eval('runNameLotCard("nl-cholim")');
  await new Promise(r=>setTimeout(r,250));
  chk(log().length===n0+1,'ריצה כפולה זהה לא נרשמת פעמיים');

  // 4. גורל אחר נרשם בנפרד (גורל הגנב מהשורות)
  d.body.insertAdjacentHTML('beforeend', w.eval('lp3Ganav130Html()'));
  [5,7,4,9].forEach((v,i)=>{ d.getElementById('lp3-gnv-r'+i).value=String(v); });
  w.eval('lp3GnvRows305()'); // קורא בפנים ל-lp3RunGanav130 העטוף
  await new Promise(r=>setTimeout(r,250));
  const L2=log();
  chk(L2.length>=n0+2,'גם גורל הגנב נרשם ('+L2.length+')');

  // 5. המפה המלאה נרשמת דרך saveMapHistory
  d.getElementById('qtext').value='האם אצליח במסחר';
  for(let t=0;t<12;t++){ w.eval('randomMothers()'); if(w.eval('lastAll&&lastAll.length')===16) break; }
  await new Promise(r=>setTimeout(r,1400));
  const L3=log();
  const mapRow=L3.find(x=>x.lot==='גורל החול - המפה המלאה');
  chk(!!mapRow&&/האם אצליח במסחר/.test(mapRow.txt),'המפה המלאה ביומן עם השאלה והפסק');

  // 6. מסך "שנה בגורל": בנייה, סיכום, סינון
  chk(w.eval('buildYearInLots308()')===true,'המסך נבנה בלשונית ההיסטוריה');
  const box=d.getElementById('yearlog-box');
  chk(/שנה בגורל/.test(box.textContent)&&/הטלות בשנה האחרונה/.test(box.textContent),'כותרת וסיכום');
  chk(!!box.querySelector('table'),'טבלת הגורלות הפעילים');
  chk(!!d.getElementById('yearlog-filter'),'בורר סינון לפי גורל');
  const items=d.getElementById('yearlog-list').children.length;
  chk(items>=3,'רשימת ההטלות מוצגת ('+items+')');
  // סינון
  d.getElementById('yearlog-filter').value='גורל החול - המפה המלאה';
  w.eval('buildYearInLots308Render()');
  const only=[...d.getElementById('yearlog-list').querySelectorAll('b')].map(b=>b.textContent);
  chk(only.length>0&&only.every(t=>t==='גורל החול - המפה המלאה'),'הסינון מצמצם לגורל אחד');

  // 7. תקרה: היומן לא חורג מ-500
  w.eval('(function(){ var L=[]; for(var i=0;i<505;i++) L.push({ts:Date.now()-i*1000,date:"x",lot:"בדיקה",txt:"y"+i}); localStorage.setItem("goralot_castlog",JSON.stringify(L)); logCast308("בדיקה2","z"); })()');
  chk(log().length<=500,'תקרת 500 רשומות נשמרת ('+log().length+')');

  console.log(f===0?'כל בדיקות שכבה 308 עברו':'נכשלו: '+f);
  process.exit(f===0?0:1);
})().catch(e=>{console.error('FATAL',e);process.exit(1);});
