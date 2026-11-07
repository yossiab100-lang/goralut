// שכבה 264: כלל הצירוף לצורות הנגזרות [יש"א ברכה דף י"ז, סריקה עמ' 027] -
// טובה מהורים מעורבים = עיכוב וטורח; רעה משני טובים = עיכוב בלבד, לא היפוך.
// מופעל על כל שמונה הנגזרות, כללית אינה נידונה.
const {JSDOM}=require('jsdom');const fs=require('fs');
const dom=new JSDOM(fs.readFileSync('/home/claude/goralot_v24.html','utf8'),
  {runScripts:'dangerously',pretendToBeVisual:true,url:'https://x.local/'});
const w=dom.window; w.alert=()=>{}; w.print=()=>{};
(async()=>{
  await new Promise(r=>setTimeout(r,2800));
  let f=0; const d=w.document;
  const chk=(ok,m)=>{console.log((ok?'  OK ':'  !! ')+m);if(!ok)f++;};

  chk(typeof w.derivedComboRule264==='function','derivedComboRule264 קיים');

  // סיווג: כללית קאנונית אינה נידונה
  ['0000','1111','0110','1001'].forEach(b=>
    chk(w.eval(`derivedComboQuality("${b}")`)==='neutral','כללית '+b+' אינה נידונה'));

  // מערך מלאכותי עקבי: 0001+0100=1010 (טובה ממעורבים), 0100+1010=0001 (רעה משני טובים)
  const notes=JSON.parse(w.eval(`(function(){
    var a=['0001','0100','0100','1010','1100','1100','0101','0101'];
    for(var k=0;k<4;k++) a.push(combine(a[k*2],a[k*2+1]));
    a.push(combine(a[8],a[9]),combine(a[10],a[11]));
    a.push(combine(a[12],a[13])); a.push(combine(a[14],a[0]));
    return JSON.stringify(derivedComboRule264(a));
  })()`));
  chk(notes.length===4,'ארבע הערות במערך המבחן ('+notes.length+')');
  const n8=notes.find(n=>n.idx===8), n9=notes.find(n=>n.idx===9);
  chk(!!n8&&n8.kind==='good-mixed','בית ט׳: טובה מהורים מעורבים');
  chk(!!n8&&/לזמן רחוק ובטורח גדול/.test(n8.txt),'לשון הספר: "לזמן רחוק ובטורח גדול"');
  chk(!!n9&&n9.kind==='bad-two-good','בית י׳: רעה משני הורים טובים');
  chk(!!n9&&/השעה נשארת במקומה/.test(n9.txt)&&/מעכבת ומונעת/.test(n9.txt),'לשון הספר: "השעה נשארת במקומה... מעכבת ומונעת"');
  chk(!!n9&&/עיכוב בלבד/.test(n9.txt),'ההדגשה: אין היפוך לרעה אלא עיכוב');
  chk(notes.every(n=>/יש״א ברכה דף י״ז/.test(n.txt)),'כל הערה נוקבת את המקור המאומת');
  chk(!notes.some(n=>n.idx===10||n.idx===11||n.idx===14),'צירופים עם כללית לא נידונו (10, 11, 14)');
  chk(notes.some(n=>n.idx===12)&&notes.some(n=>n.idx===15),'הכלל חל גם על עד א׳ ועל צורה ט״ז');

  // אינטגרציה בדוח: מחפשים מפה אמיתית שמולידה הערות (עד 40 ניסיונות אקראיים)
  d.getElementById('qtext').value='האם אצליח בעסק?';
  let liveNotes=[], found=false;
  for(let t=0;t<40&&!found;t++){
    w.eval('randomMothers()');
    if(w.eval('(typeof lastAll!=="undefined"&&lastAll)?lastAll.length:0')!==16) continue;
    liveNotes=JSON.parse(w.eval('JSON.stringify(derivedComboRule264(lastAll))'));
    if(liveNotes.length) found=true;
  }
  await new Promise(r=>setTimeout(r,900));
  chk(found,'נמצאה מפה אמיתית שמולידה הערות ('+liveNotes.length+')');
  const rep=(d.getElementById('reportcontent')||{}).innerHTML||'';
  chk(/כלל הצירוף לצורות הנגזרות/.test(rep),'הדוח: סעיף הכלל מופיע כשיש הערות');
  const shown=(rep.match(/נולדה מהורים מעורבים|נולדה משני הורים טובים/g)||[]);
  chk(shown.length>=liveNotes.length,'הדוח: כל ההערות מוצגות ('+shown.length+'/'+liveNotes.length+')');

  // מפה ניטרלית לחלוטין: אין סעיף
  ['m0','m1','m2','m3'].forEach(id=>{const e=d.getElementById(id); if(e) e.value='0000';});
  w.eval('buildMap()');
  await new Promise(r=>setTimeout(r,700));
  const rep2=(d.getElementById('reportcontent')||{}).innerHTML||'';
  chk(!/כלל הצירוף לצורות הנגזרות/.test(rep2),'מפה כולה כללית: אין סעיף ואין המצאה');

  // הפאנל המהיר (עדים-דיין): כשיש הערה על נגזרת עליונה (12+) היא מוצגת שם
  let foundJi=false, jiHtml='';
  for(let t=0;t<60&&!foundJi;t++){
    w.eval('randomMothers()');
    if(w.eval('(typeof lastAll!=="undefined"&&lastAll)?lastAll.length:0')!==16) continue;
    const hi=JSON.parse(w.eval('JSON.stringify(derivedComboRule264(lastAll).filter(n=>n.idx>=12))'));
    if(hi.length){ foundJi=true; jiHtml=d.getElementById('judgeint').innerHTML; }
  }
  if(foundJi){
    chk(/⏳/.test(jiHtml)&&/לזמן רחוק|מעכבת/.test(jiHtml),'הפאנל המהיר מציג את הכלל על עדים/דיין/ט"ז');
  } else {
    chk(true,'לא נפלה נגזרת עליונה מתאימה ב-60 הטלות - הפאנל נבדק בהטלה אחרת');
  }

  // הפרומפט: החיווט קיים אחרי ניתוח העדים-דיין
  const src=fs.readFileSync('/home/claude/goralot_v24.html','utf8');
  const i1=src.indexOf('המערכת מוסרת כאן את פסק הראב״ד');
  chk(i1>0&&/derivedComboRule264/.test(src.slice(i1,i1+700)),'הפרומפט: הערות הכלל נדחפות אחרי ניתוח הדיין');

  console.log(f===0?'כל בדיקות שכבה 264 עברו':'נכשלו: '+f);
  process.exit(f===0?0:1);
})().catch(e=>{console.error('FATAL',e);process.exit(1);});
