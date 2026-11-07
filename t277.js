// שכבה 277: שלושה חשבונות מספר הסודות [עמ' 312-324]
const {JSDOM}=require('jsdom');const fs=require('fs');
const dom=new JSDOM(fs.readFileSync('/home/claude/goralot_v24.html','utf8'),
  {runScripts:'dangerously',pretendToBeVisual:true,url:'https://x.local/'});
const w=dom.window; w.alert=()=>{}; w.print=()=>{};
(async()=>{
  await new Promise(r=>setTimeout(r,3000));
  let f=0; const d=w.document;
  const chk=(ok,m)=>{console.log((ok?'  OK ':'  !! ')+m);if(!ok)f++;};

  // כוכב הלידה: דוד+רחל - גדול 14+238=252 → 252%7=0→ז׳=נוגה; קטן 14+13=27 → 6=חמה
  chk(w.eval('amGem("דוד",false)')===14&&w.eval('amGem("רחל",false)')===238,'גימטריה גדולה: דוד=14, רחל=238');
  chk(w.eval('amGem("רחל",true)')===13,'גימטריה קטנה: רחל=13');
  d.getElementById('sds-n').value='דוד'; d.getElementById('sds-m').value='רחל';
  w.eval('runSodotStar()');
  let o=d.getElementById('sds-out').textContent;
  chk(/252/.test(o)&&/נוגה/.test(o),'במספר גדול: 252 ← ז׳ ← נוגה');
  chk(/27/.test(o)&&/חמה/.test(o),'במספר קטן: 27 ← ו׳ ← חמה');
  chk(/הקריאות חלוקות/.test(o),'חילוק הקריאות מסומן ולא מוכרע');
  chk(w.eval('SODOT_STAR7.join(",")')==='כוכב,לבנה,שבתאי,צדק,מאדים,חמה,נוגה','סדר הכוכבים כבדפוס עמ׳ 313');
  // קלט ריק לא שובר
  d.getElementById('sds-n').value=''; w.eval('runSodotStar()');
  chk(/יש להזין/.test(d.getElementById('sds-out').textContent),'קלט חסר - הודעה ולא שבירה');

  // סימן המטר
  d.getElementById('mtr-sel').value='14'; w.eval('runMatar()');
  o=d.getElementById('mtr-out').textContent;
  chk(/חשון, כסליו, טבת, שבט/.test(o)&&/יגיל יה/.test(o),'י״ד בתמוז ← ד׳ החודשים השניים, הסימן נקוב');

  // סימן לרופא חולים
  chk(w.eval('ROFE30.length')===30,'ל׳ סימנים בדיוק');
  const sel=d.getElementById('rofe-sel');
  chk(sel.options.length===30,'בורר שלושים ימים נבנה');
  sel.value='3'; w.eval('runRofe()');
  chk(/יקום/.test(d.getElementById('rofe-out').textContent),'ג׳ לחודש ← יקום');
  sel.value='26'; w.eval('runRofe()');
  chk(/מיד יתרפא/.test(d.getElementById('rofe-out').textContent),'כ״ו לחודש ← מיד יתרפא');
  sel.value='30'; w.eval('runRofe()');
  o=d.getElementById('rofe-out').textContent;
  chk(/יחלה חולי גדול/.test(o)&&/יאריך בחוליו/.test(o),'ל׳ לחודש ← הסימן המלא כולל ההמשך מעמ׳ 324');
  chk(/322-324/.test(o)&&/אין זו עצה רפואית/.test(o),'מקור וסייג רפואי נקובים');

  // טאב, מאתר, פרומפט
  chk(w.eval('GROUPS.some(g=>(g.tabs||[]).some(t=>t[0]==="sodhesh"))'),'הטאב קיים ב-GROUPS');
  w.eval('goralFinder("חשבוני")');
  chk(/חשבוני ספר הסודות/.test(d.getElementById('goral-finder-out').textContent),'המאתר מוצא את הטאב החדש');
  const src=fs.readFileSync('/home/claude/goralot_v24.html','utf8');
  chk(/כוכב הלידה - שמו ושם אמו מוד ז׳ \[313\]/.test(src),'קטלוג חלק 0 עודכן בשלושת החשבונות');
  await new Promise(r=>setTimeout(r,1100));
  chk(!!d.getElementById('sds-out-copy')&&!!d.getElementById('rofe-out-copy'),'כפתורי העתקה הוזרקו לפלטים החדשים');

  console.log(f===0?'כל בדיקות שכבה 277 עברו':'נכשלו: '+f);
  process.exit(f===0?0:1);
})().catch(e=>{console.error('FATAL',e);process.exit(1);});
