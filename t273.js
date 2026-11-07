// שכבה 273: צורה אחת - שלוש מסורות + עדי ספר הסודות עמ' 334
const {JSDOM}=require('jsdom');const fs=require('fs');
const dom=new JSDOM(fs.readFileSync('/home/claude/goralot_v24.html','utf8'),
  {runScripts:'dangerously',pretendToBeVisual:true,url:'https://x.local/'});
const w=dom.window; w.alert=()=>{}; w.print=()=>{};
(async()=>{
  await new Promise(r=>setTimeout(r,3000));
  let f=0; const d=w.document;
  const chk=(ok,m)=>{console.log((ok?'  OK ':'  !! ')+m);if(!ok)f++;};

  // הרובריקה המשולשת
  ['of-r0','of-r1','of-r2','of-r3'].forEach((id,i)=>{d.getElementById(id).value=[7,6,7,7][i];});
  w.eval('runOneFig()');
  const o=d.getElementById('onefig-out').textContent;
  chk(/בר הלחי/.test(o),'0100 ← בר הלחי');
  chk(/המפה המרכזית/.test(o)&&/בשורת ראב״ע/.test(o)&&/נוסח זינאתי/.test(o),'שלוש המסורות מוצגות');
  chk(/113-116/.test(o)&&/209-213/.test(o),'מקורות שתי המסורות הנוספות נקובים');
  chk(/אין ביניהן הכרעה/.test(o),'אין הכרעה בין המסורות - נאמר במפורש');
  // כל 16 הצורות נדרשות בשלוש המסורות
  let full=0;
  for(let n=0;n<16;n++){
    const bin=n.toString(2).padStart(4,'0');
    const ok3=w.eval('!!(FIGMAP["'+bin+'"]&&IBNEZRA_FIGS["'+bin+'"]&&ZINATI_FIGS["'+bin+'"])');
    if(ok3) full++;
  }
  chk(full===16,'כל 16 הצורות קיימות בשלוש המסורות ('+full+'/16)');
  // עד הדרך
  const src=fs.readFileSync('/home/claude/goralot_v24.html','utf8');
  chk(/חשוב שמך ושם המקום שתלך בו ותוסיף עליו י״ג/.test(src),'עד שני לגורל הדרך [ספר הסודות עמ׳ 334]');
  chk(/ובכ״י אחר ראיתי: בחשבון גדול ובלי להוסיף י״ג/.test(src),'נוסח הכ״י החלופי מתועד');
  // העד מוצג בכרטיס הדרך עצמו
  await new Promise(r=>setTimeout(r,500));
  const dc=(d.getElementById('nl-derech')||{}).innerHTML||'';
  chk(/עד שני/.test(dc)&&/334/.test(dc),'העד מוצג בכרטיס גורל הדרך');
  // עד הנשואין
  const ns=(d.getElementById('s-amshort')||{}).textContent||'';
  chk(/מי ישלוט האיש או האישה/.test(ns)&&/בדוק/.test(ns),'עד שני לחשבון הנשואין, חותם "בדוק"');
  chk(w.eval('GROUPS.some(g=>g.tabs.some(t=>t[0]==="onefig"))'),'טאב שלוש המסורות רשום');

  console.log(f===0?'כל בדיקות שכבה 273 עברו':'נכשלו: '+f);
  process.exit(f===0?0:1);
})().catch(e=>{console.error('FATAL',e);process.exit(1);});
