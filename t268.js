// שכבה 268: מלאכי י"ב החודשים אומתו מול סריקת אוצרות מלאכים עמ' 117-118;
// נוסח מסמכי הלימוד (שיוחס בטעות לעמ' 117) נשמר כמסורת נפרדת;
// עד שני לגורל העקרה [עמ' 109] מתועד.
const {JSDOM}=require('jsdom');const fs=require('fs');
const dom=new JSDOM(fs.readFileSync('/home/claude/goralot_v24.html','utf8'),
  {runScripts:'dangerously',pretendToBeVisual:true,url:'https://x.local/'});
const w=dom.window; w.alert=()=>{}; w.print=()=>{};
(async()=>{
  await new Promise(r=>setTimeout(r,2800));
  let f=0; const d=w.document;
  const chk=(ok,m)=>{console.log((ok?'  OK ':'  !! ')+m);if(!ok)f++;};

  const scan={'ניסן':'אוריאל','אייר':'להטיאל','סיון':'פניאל','תמוז':'זוריאל','אב':'ברקיאל','אלול':'חניאל',
    'תשרי':'נוריאל','חשון':'גבריאל','כסלו':'מאדוניאל','טבת':'שניאל','שבט':'גבריאל','אדר':'רומיאל'};
  const docs={'תמוז':'עמיאל','אב':'כוריאל','אלול':'מנחנאל','תשרי':'ורדיאל','חשון':'נוריאל',
    'כסלו':'עדנאל','טבת':'בארכיאל','שבט':'אמביאל','אדר':'אמניאל'};

  // MONTHS: 12/12 מול הסריקה, והנוסח הישן נשמר
  const M=JSON.parse(w.eval('JSON.stringify(MONTHS.map(m=>({n:m.n,ang:m.ang,docs:m.angDocs})))'));
  chk(M.every(m=>m.ang===scan[m.n]),'MONTHS.ang תואם את הסריקה 12/12');
  chk(M.every(m=>m.docs&&(docs[m.n]?m.docs===docs[m.n]:m.docs===scan[m.n])),'נוסח המסמכים נשמר ב-angDocs');
  // MONTH_KAB
  const K=JSON.parse(w.eval('JSON.stringify(MONTH_KAB.map(m=>({n:m.n,ang:m.angOtzrot,src:m.angOtzrotSrc})))'));
  chk(K.every(m=>m.ang===scan[m.n]),'MONTH_KAB.angOtzrot תואם את הסריקה 12/12');
  chk(K.every(m=>/אומת מול הסריקה 1\.11\.2026/.test(m.src||'')),'המקור נוקב באימות מול הסריקה');
  // גבריאל פעמיים - כך בדפוס
  chk(M.filter(m=>m.ang==='גבריאל').length===2,'גבריאל מופיע פעמיים (חשון ושבט) - כך בדפוס');
  // כרטיס התפילה מציג את שלוש המסורות
  w.eval('try{fillPrayerDynamic()}catch(e){}');
  const pr=(d.getElementById('pr-mang')||{}).innerHTML||'';
  chk(/אומת מול הסריקה/.test(pr),'כרטיס התפילה: המקור המאומת נקוב');
  const src=fs.readFileSync('/home/claude/goralot_v24.html','utf8');
  chk(/נוסח מסמכי הלימוד: <b>/.test(src)&&/טרם אותר \(שכבה 268\)/.test(src),'נוסח המסמכים מוצג כחלופה עם ייחוס כן');
  chk(/שלוש מסורות עם מקור לכל אחת/.test(src),'התיעוד עודכן לשלוש מסורות');
  // העד השני לעקרה
  const ak=(d.getElementById('s-akara')||{}).textContent||'';
  chk(/עד שני עצמאי/.test(ak)&&/אוצרות מלאכים עמ׳ 109/.test(ak),'כרטיס העקרה: העד השני מאוצרות מלאכים עמ׳ 109');
  chk(/וכמה ימים בחודש/.test(ak)&&/במספר קטן/.test(ak),'העד השני מאשר את הימים בחודש ואת המספר הקטן');
  // המסורת השלישית (שורשי השמות) לא נפגעה
  chk(w.eval('MONTH_KAB[0].angShorshei')==='אוריאל / מיכאל','מסורת שורשי השמות שמורה');

  console.log(f===0?'כל בדיקות שכבה 268 עברו':'נכשלו: '+f);
  process.exit(f===0?0:1);
})().catch(e=>{console.error('FATAL',e);process.exit(1);});
