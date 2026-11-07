// שכבה 258: גורל השם עבר לשיטה הבינארית של בר מאיר פרק 41 (הכרעת המשתמש 26.10.2026)
const {JSDOM}=require('jsdom');const fs=require('fs');
const dom=new JSDOM(fs.readFileSync('/home/claude/goralot_v24.html','utf8'),
  {runScripts:'dangerously',pretendToBeVisual:true,url:'https://x.local/'});
const w=dom.window; w.alert=()=>{}; w.print=()=>{};
(async()=>{
  await new Promise(r=>setTimeout(r,2400));
  let f=0; const d=w.document;
  const chk=(ok,m)=>{console.log((ok?'  OK ':'  !! ')+m);if(!ok)f++;};

  // הדוגמה של הספר: אברם = 0111 = נשוא ראש
  const r1=w.eval('JSON.parse(JSON.stringify(calcNameLot("אברם","")))');
  chk(r1.bin==='0111','אברם → 0111 ('+r1.bin+')');
  chk(r1.name==='נשוא ראש','אברם → נשוא ראש ('+r1.name+')');
  chk(r1.verified===true,'verified=true (שיטה מצוטטת)');
  chk(r1.index===null,'המודולו-16 אינו מחושב עוד (index=null)');
  chk(/בר מאיר/.test(r1.method),'שם השיטה: בר מאיר');
  chk(/עמ׳ 142/.test(r1.src)&&/258/.test(r1.src),'המקור והשכבה נקובים');

  // שם ארוך: הצמצום לארבע הראשונות נמסר
  const r2=w.eval('JSON.parse(JSON.stringify(calcNameLot("דוד","רחל")))');
  chk(r2.bin==='1111','דוד+רחל → ארבע ראשונות דודר → 1111 ('+r2.bin+')');
  chk(r2.name==='קהלה','→ קהלה ('+r2.name+')');
  chk(/ארבע הראשונות/.test(r2.reduceNote),'הצמצום נמסר: '+r2.reduceNote);
  chk(Array.isArray(r2.steps)&&r2.steps.length>=6,'פירוט אות-אות ('+r2.steps.length+' צעדים)');

  // runNameLot: הפלט החדש
  const ni=d.getElementById('name-lot-input'), nm=d.getElementById('name-lot-mother');
  if(ni&&nm){
    ni.value='אבר'; nm.value='ם';
    w.eval('runNameLot()');
    const out=d.getElementById('name-lot-result').innerHTML;
    chk(/0111/.test(out)&&/נשוא ראש/.test(out),'runNameLot: אברם מפוצל נותן 0111 נשוא ראש');
    chk(!/מודולו 16/.test(out),'runNameLot: אין עוד מודולו 16 בפלט');
    chk(/אי זוגי זוהי נקודה/.test(out),'runNameLot: לשון הספר מצוטטת');
  } else chk(false,'שדות גורל השם לא נמצאו');

  // הפאנל הסטטי: ההכרעה מתועדת
  const src=fs.readFileSync('/home/claude/goralot_v24.html','utf8');
  chk(/הוכרע 26\.10\.2026 \(שאלה 20, שכבה 258\)/.test(src),'הפאנל: ההכרעה מתועדת');
  chk(/אינם מחושבים עוד/.test(src),'הפאנל: ירידת המודולו-16 מתועדת');
  // שורת הפרומפט החדשה
  chk(/גורל השם \[בר מאיר פרק 41/.test(src),'הפרומפט: גורל השם בשם מקורו');
  chk(!/אל תזכיר את גורל השם בתשובה הכתובה כלל/.test(src),'הפרומפט: האיסור הישן הוחלף');
  // bmNameLotAudit עדיין ירוק
  const au=w.eval('JSON.stringify(bmNameLotAudit())');
  chk(/"ok":true/.test(au),'bmNameLotAudit ירוק');

  console.log(f===0?'כל בדיקות שכבה 258 עברו':'נכשלו: '+f);
  process.exit(f===0?0:1);
})().catch(e=>{console.error('FATAL',e);process.exit(1);});
