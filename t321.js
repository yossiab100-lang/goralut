// שכבה 318: יישורי לשון ותיאור-שיטה
// 1. אחיתופל: תיאור הזרימה ושדה השיטה כלשון מסמך המקור ("לבחור מספר אחד (בין 1-117) בלבד")
// 2. זיווג A ט': "אין זיוגם עולה יפה" כלשון עד הפרויקט עמ' 99
// 3. זיווג B חלופה ד': "יאהבו זל״ז" כלשון שני העדים עמ' 100
const {JSDOM}=require('jsdom');const fs=require('fs');
const dom=new JSDOM(fs.readFileSync('/home/claude/goralot_v24.html','utf8'),
  {runScripts:'dangerously',pretendToBeVisual:true,url:'https://x.local/'});
const w=dom.window; w.alert=()=>{}; w.print=()=>{};
const sq=t=>String(t).replace(/[֑-ׇ]/g,'').replace(/[^א-ת0-9]/g,'');
(async()=>{
  await new Promise(r=>setTimeout(r,3000));
  let f=0; const d=w.document;
  const chk=(ok,m)=>{console.log((ok?'  OK ':'  !! ')+m);if(!ok)f++;};
  chk(w.eval('APP_BUILD_INFO.layer')>=318,'APP_BUILD_INFO.layer >= 318');

  // 1. אחיתופל
  const html=fs.readFileSync('/home/claude/goralot_v24.html','utf8');
  chk(html.indexOf('בחירת מספר אחד 1–117')>=0,'לוח האודיט: הזרימה היא בחירת מספר אחד');
  chk(html.indexOf('תפילה ← נקודות ← זיווג')<0,'תיאור הזרימה הישן (נקודות-זיווג) הוסר');
  const how=w.eval("LOT_TABS['גורל אחיטופל'].how");
  chk(/מספר אחד/.test(how)&&/117/.test(how),'שדה השיטה בקטלוג: '+how);
  // הטאב עצמו: סליידר 1-117
  const gsl=d.getElementById('gsl');
  chk(!!gsl&&gsl.min==='1'&&gsl.max==='117','סליידר הטאב 1-117');
  // עד ההוראות נשמר
  const hdr=fs.readFileSync('/home/claude/srcs/achitofel_doc_header.txt','utf8');
  chk(hdr.indexOf('לבחור מספר אחד (בין 1-117) בלבד')>=0,'עד ההוראות שמור ונוקב בבחירת מספר');

  // 2+3. זיווג כלשון הדפוס
  const A=JSON.parse(w.eval('JSON.stringify(ZIVUG_A)'));
  const r9=A.find(r=>r.r===9);
  chk(r9&&r9.txt.indexOf('אין זיוגם עולה יפה')>=0&&r9.txt.indexOf('זיווגם')<0,'זיווג A ט׳: "זיוגם" כדפוס');
  const B=JSON.parse(w.eval('JSON.stringify(ZIVUG_B_ALT)'));
  const r4=B.find(r=>r.r===4);
  chk(r4&&r4.txt.indexOf('יאהבו זל״ז')>=0,'זיווג B ד׳: "זל״ז" כדפוס');
  // והלשונות אכן בדפוס
  const WB=sq(fs.readFileSync('/home/claude/srcs/netiv_or_haganuz_doc.txt','utf8'));
  chk(WB.indexOf(sq('אין זיוגם עולה יפה'))>=0,'"אין זיוגם עולה יפה" בעד הפרויקט');
  chk(WB.indexOf(sq('יאהבו זל"ז באהבה ואחוה ופרנסתם בדוחק'))>=0,'"יאהבו זל״ז..." בעד הפרויקט');

  // אין רגרסיה
  const aud=w.eval('typeof runAllAudits285==="function"?runAllAudits285():"אין"');
  chk(String(aud).indexOf('נכשל')<0,'runAllAudits285 ירוק');

  console.log(f===0?'כל בדיקות שכבה 318 עברו':'נכשלו: '+f);
  process.exit(f===0?0:1);
})().catch(e=>{console.error('FATAL',e);process.exit(1);});
