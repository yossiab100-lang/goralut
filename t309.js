// שכבה 309: קידומות פקודה בלוח Ctrl+K - ?חיפוש, ש:שאלה, !הטלה
const {JSDOM}=require('jsdom');const fs=require('fs');
const dom=new JSDOM(fs.readFileSync('/home/claude/goralot_v24.html','utf8'),
  {runScripts:'dangerously',pretendToBeVisual:true,url:'https://x.local/'});
const w=dom.window; w.alert=()=>{}; w.print=()=>{};
(async()=>{
  await new Promise(r=>setTimeout(r,3000));
  let f=0; const d=w.document;
  const chk=(ok,m)=>{console.log((ok?'  OK ':'  !! ')+m);if(!ok)f++;};

  chk(w.eval('APP_BUILD_INFO.layer')>=309,'APP_BUILD_INFO.layer >= 309');

  // 1. המפענח
  const P=t=>JSON.parse(w.eval('JSON.stringify(cmdPrefix309('+JSON.stringify(t)+'))'));
  chk(P('?חתונה')&&P('?חתונה').k==='search'&&P('?חתונה').arg==='חתונה','?חתונה -> חיפוש');
  chk(P('ש: האם אצליח')&&P('ש: האם אצליח').k==='ask'&&P('ש: האם אצליח').arg==='האם אצליח','ש: -> שאלה');
  chk(P('!האם לנסוע')&&P('!האם לנסוע').k==='cast'&&P('!האם לנסוע').arg==='האם לנסוע','! -> הטלה');
  chk(P('זיווג')===null,'שם גורל בלי קידומת נשאר קפיצת טאב');
  chk(P('שלום')===null,'מילה שמתחילה ב-ש בלי נקודתיים אינה קידומת');

  // 2. התצוגה: שורת עזרה בקלט ריק, כפתור ביצוע בקידומת
  w.eval('cmdPaletteOpen297()');
  w.eval('cmdPaletteRender297("")');
  chk(/קיצורים:/.test(d.getElementById('cmd-pal-out-297').innerHTML),'שורת הקיצורים בקלט ריק');
  d.getElementById('cmd-pal-in-297').value='?חתונה';
  w.eval('cmdPaletteRender297("?חתונה")');
  const btn=d.getElementById('cmd-pal-prefix-309');
  chk(!!btn&&/חפש בתוכן/.test(btn.textContent),'כפתור הביצוע לקידומת חיפוש');

  // 3. ביצוע חיפוש: קופץ לטאב החיפוש, ממלא ומריץ
  chk(w.eval('cmdPrefixRun309(cmdPrefix309("?חתונה"))')===true,'הרצת ?חתונה מחזירה true');
  await new Promise(r=>setTimeout(r,200));
  chk(d.getElementById('content-search').value==='חתונה','שדה החיפוש התמלא');
  chk(/תוצאות/.test(d.getElementById('content-search-out').textContent),'החיפוש רץ והציג תוצאות');
  chk(d.getElementById('cmd-pal-297').style.display==='none','הלוח נסגר');

  // 4. ביצוע שאלה: ממלא את qtext בלי להטיל
  w.eval('lastAll=null');
  w.eval('cmdPrefixRun309(cmdPrefix309("ש: האם העסקה תצליח"))');
  await new Promise(r=>setTimeout(r,150));
  chk(d.getElementById('qtext').value==='האם העסקה תצליח','ש: מילא את שדה השאלה');
  chk(w.eval('lastAll')===null,'בלי הטלה');

  // 5. ביצוע הטלה: ממלא ומטיל מיד
  // הטלה אקראית יכולה לנחות על קהילה/ארום/זנב התלי בבית א' - והמערכת עוצרת
  // כדין הספר [יש"א ברכה עמ' 15-16]. לכן: מריצים שוב כמו משתמש, עד מפה כשרה.
  let cast=false;
  for(let t=0;t<12&&!cast;t++){
    w.eval('cmdPrefixRun309(cmdPrefix309("!האם לצאת לדרך"))');
    await new Promise(r=>setTimeout(r,250));
    if(w.eval('lastAll&&lastAll.length')===16){ cast=true; break; }
    // אם נעצר - חייבת לעמוד הודעת הפסילה של הספר, לא שקט
    const halt=(d.getElementById('judgeint')||{}).textContent||'';
    if(!/אין הטעה טובה|אינה מורה|גורל פסול/.test(halt)){ break; }
  }
  chk(d.getElementById('qtext').value==='האם לצאת לדרך','! מילא את השאלה');
  chk(cast,'והטיל מפה מלאה (עצירות ביניים רק בדין קהילה/ארום/זנב התלי)');

  // 6. Enter בלוח מכבד קידומת (דרך מאזין המקלדת של הקלט)
  w.eval('cmdPaletteOpen297()');
  const inp=d.getElementById('cmd-pal-in-297');
  inp.value='ש: שאלת אנטר';
  inp.dispatchEvent(new w.KeyboardEvent('keydown',{key:'Enter',bubbles:true}));
  await new Promise(r=>setTimeout(r,150));
  chk(d.getElementById('qtext').value==='שאלת אנטר','Enter עם קידומת מבצע אותה');

  console.log(f===0?'כל בדיקות שכבה 309 עברו':'נכשלו: '+f);
  process.exit(f===0?0:1);
})().catch(e=>{console.error('FATAL',e);process.exit(1);});
