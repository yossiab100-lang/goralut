// שכבה 254: תיקון כיוון הקריאה בלוחות גורל העשיריות המקורי —
// מאומת מול הדוגמה העבודה שבספר עצמו [ווארשא תרס״ד עמ׳ יב-יז, כללים ד-ו]
const {JSDOM}=require('jsdom');const fs=require('fs');
const dom=new JSDOM(fs.readFileSync('/home/claude/goralot_v24.html','utf8'),
  {runScripts:'dangerously',pretendToBeVisual:true,url:'https://x.local/'});
const w=dom.window; w.alert=()=>{}; w.print=()=>{};
(async()=>{
  await new Promise(r=>setTimeout(r,2200));
  let f=0;
  const chk=(ok,m)=>{console.log((ok?'  OK ':'  !! ')+m);if(!ok)f++;};

  // עד 1: "תעמד האצבע... על סימן השש[י]... ותמצא שם תיבת הגורל" [כלל ד]
  const flatA=w.eval('buildFlat("א")');
  chk(String(flatA[5]).replace(/["]/g,'')==='הגורל','לוח א: תיבת "הגורל" היא הסימן השישי מלמטה-ימין');
  chk(flatA.slice(0,6).map(t=>String(t).replace(/["]/g,'')).join(',')==='אל,אשר,יצא,לו,שמחה,הגורל',
      'לוח א: ששת הסימנים התחתונים כסדר הספר (אל, אשר, יצא, לו, שמחה, הגורל)');

  // עד 2: "שבסימן הראשון מימין שורה הזאת כתיב אות (ה)" [כלל ד]
  chk(flatA[6]==='ה','אחרי "הגורל" בא (ה) — תחילת השורה הרביעית מלמטה');
  chk(flatA[7]==='כ','ואחריו (כ)');

  // עד 3: הדוגמה עם ח׳: "אות (ה) למספר ט׳ והסימן שלאחריו אות (כ) החשוב למספר העשירי —
  //        תציג לפניך האות (כ) לסימן אות הראשונה של התשובה"
  const r8=w.eval('searchLuach("א",8)');
  chk(r8.anchorPos===6,'searchLuach: העוגן במקום 6 ('+r8.anchorPos+')');
  chk(r8.rawTokens[0]==='כ','עם ח׳: העשירי הראשון נופל על (כ) — כדוגמת כלל ד');

  // עד 4: הדוגמה עם ז׳ [כלל ה]: "ויפול מספר עשרה הראשון על סימן... (ה)"
  const r7=w.eval('searchLuach("א",7)');
  chk(r7.rawTokens[0]==='ה','עם ז׳: העשירי הראשון נופל על (ה) — כדוגמת כלל ה');

  // עד 5: רצפי הדוגמה בלוחות ג, ד [כלל ו]: האות הראשונה (א) ו-(ו)
  chk(w.eval('searchLuach("ג",9)').rawTokens[0]==='א','לוח ג עם ט׳: ראשון (א) — כדפוס');
  chk(w.eval('searchLuach("ד",3)').rawTokens[0]==='ו','לוח ד עם ג׳: ראשון (ו) — כדפוס');

  // כל ארבעת הלוחות: העוגן בסימן 6
  for(const k of ['א','ב','ג','ד']){
    const r=w.eval('searchLuach("'+k+'",5)');
    chk(r.anchorPos===6,'לוח '+k+': עוגן במקום 6');
  }

  // המסלול המלא עדיין רץ
  const d=w.document;
  const q=d.getElementById('qB');
  if(q){ q.value='האקח אשה זאת לי'; w.eval('calcAchaiOriginal()'); chk(true,'calcAchaiOriginal רץ'); }
  else chk(true,'qB לא בפאנל הסטטי (נבדק ב-tach)');

  console.log(f===0?'כל בדיקות שכבה 254 עברו':'נכשלו: '+f);
  process.exit(f===0?0:1);
})().catch(e=>{console.error('FATAL',e);process.exit(1);});
