// שכבה 305: סגירת פערי קלט-מול-מקור - פאנלי הקיצור מתמלאים מהכרטיסים, וגורל הגנב סופר שורות
const {JSDOM}=require('jsdom');const fs=require('fs');
const dom=new JSDOM(fs.readFileSync('/home/claude/goralot_v24.html','utf8'),
  {runScripts:'dangerously',pretendToBeVisual:true,url:'https://x.local/'});
const w=dom.window; w.alert=()=>{}; w.print=()=>{};
(async()=>{
  await new Promise(r=>setTimeout(r,3500));
  let f=0; const d=w.document;
  const chk=(ok,m)=>{console.log((ok?'  OK ':'  !! ')+m);if(!ok)f++;};

  chk(w.eval('APP_BUILD_INFO.layer')>=305,'APP_BUILD_INFO.layer >= 305');
  chk(!!d.getElementById('nl-cholim-f0'),'כרטיסי השמות נבנו');

  // 1. כרטיס חולי -> פאנל הקיצור של גורלות החולי
  [['nl-cholim-f0','דוד'],['nl-cholim-f1','רחל'],['nl-cholim-f2','ראשון']]
    .forEach(([id,v])=>{ d.getElementById(id).value=v; });
  w.eval('runNameLotCard("nl-cholim")');
  const medExp=w.eval('gemBreakdown([{label:"",word:"דוד"},{label:"",word:"רחל"},{label:"",word:"ראשון"}], MED_LOTS["גורל החולים"].mod, "small").total');
  chk(d.getElementById('ohgMedSum').value===String(medExp),'ohgMedSum התמלא מהכרטיס ('+medExp+', מספר קטן כלשון הספר)');
  const medSel=d.getElementById('ohgMedLot');
  chk(medSel.options[medSel.selectedIndex]&&medSel.options[medSel.selectedIndex].value==='גורל החולים','ohgMedLot נבחר: גורל החולים');
  chk(/גורל החולים|שארית|שיור/.test(d.getElementById('nl-cholim-out').textContent),'הכרטיס עצמו הציג קריאה');

  // 2. כרטיס המסע (מספר גדול נעול) -> פאנל החשבון. שאול=337 כדוגמת הספר, חברון=266
  [['nl-masa-f0','שאול'],['nl-masa-f1','חברון']].forEach(([id,v])=>{ d.getElementById(id).value=v; });
  w.eval('runNameLotCard("nl-masa")');
  chk(d.getElementById('ohgSideSum').value==='603','ohgSideSum = שאול(337)+חברון(266) = 603');
  const sideSel=d.getElementById('ohgSideLot');
  chk(sideSel.options[sideSel.selectedIndex]&&sideSel.options[sideSel.selectedIndex].value==='גורל המסע','ohgSideLot נבחר: גורל המסע');

  // 3. כרטיס עזרא -> בוררי השיורים של פאנל הזיווג
  [['nl-ezra-f0','דוד'],['nl-ezra-f1','שרה'],['nl-ezra-f2','רחל'],['nl-ezra-f3','לאה']]
    .forEach(([id,v])=>{ d.getElementById(id).value=v; });
  d.getElementById('nl-ezra-kind').value='full';
  w.eval('runNlEzra()');
  chk(d.getElementById('ohgZivugA').value==='6','ohgZivugA = שיור החתן ואמו (519 השלך ט׳ ט׳ = 6)');
  chk(d.getElementById('ohgZivugB').value==='4','ohgZivugB = שיור הכלה ואמה (274 השלך ט׳ ט׳ = 4)');

  // 4. גורל הגנב: "תעשה ד׳ שורות נקודות... ותמנה הנקודות האחדים" - המערכת סופרת, לא המשתמש
  d.body.insertAdjacentHTML('beforeend', w.eval('lp3Ganav130Html()'));
  chk(!!d.getElementById('lp3-gnv-r0')&&!!d.getElementById('lp3-gnv-0'),'ארבעת שדות השורות קיימים לצד השדה הישיר');
  [5,7,4,9].forEach((v,i)=>{ d.getElementById('lp3-gnv-r'+i).value=String(v); });
  w.eval('lp3GnvRows305()');
  chk(d.getElementById('lp3-gnv-0').value==='3','שורות 5,7,4,9: שלוש אי-זוגיות -> אחדים = 3');
  chk(/מי הגנב/.test((d.getElementById('lp3-gnv-out')||{}).textContent||''),'הקריאה רצה מיד מהשורות');
  d.getElementById('lp3-gnv-r2').value='';
  d.getElementById('lp3-gnv-0').value='99';
  w.eval('lp3GnvRows305()');
  chk(d.getElementById('lp3-gnv-0').value==='99','שורה חסרה: אין חישוב חלקי ואין דריסה');

  console.log(f===0?'כל בדיקות שכבה 305 עברו':'נכשלו: '+f);
  process.exit(f===0?0:1);
})().catch(e=>{console.error('FATAL',e);process.exit(1);});
