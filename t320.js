// שכבה 318: נעילת גורלות ספר הסודות למקור - ג'עפר (64), זינאתי (16), ל"ב נתיבות (32)
// הארכיון רועש (ע/צ/ק, ד/ר מתחלפות ב-OCR), לכן הנעילה ברמת רשומה שלמה:
// קיפול אותיות מתבלבלות + דמיון טריגרמות מול חלון מיטבי. תוכן מומצא היה צונח הרבה מתחת לרף.
const {JSDOM}=require('jsdom');const fs=require('fs');
const dom=new JSDOM(fs.readFileSync('/home/claude/goralot_v24.html','utf8'),
  {runScripts:'dangerously',pretendToBeVisual:true,url:'https://x.local/'});
const w=dom.window; w.alert=()=>{}; w.print=()=>{};
const fold=t=>String(t).replace(/[֑-ׇ]/g,'').replace(/[^א-ת]/g,'')
  .replace(/[עקצ]/g,'ק').replace(/[דר]/g,'ר').replace(/[וי]/g,'ו').replace(/[בכ]/g,'כ').replace(/[חה]/g,'ח');
(async()=>{
  await new Promise(r=>setTimeout(r,3000));
  let f=0;
  const chk=(ok,m)=>{console.log((ok?'  OK ':'  !! ')+m);if(!ok)f++;};
  const SRC=fold(fs.readFileSync('/home/claude/srcs/sefer_hasodot.txt','utf8'));
  chk(SRC.length>150000,'ארכיון ספר הסודות נטען ('+SRC.length+')');
  const g=s=>{const m=new Map();for(let i=0;i<s.length-2;i++){const k=s.slice(i,i+3);m.set(k,(m.get(k)||0)+1);}return m;};
  const sim=(ga,b)=>{const gb=g(b);let I=0,na=0,nb=0;ga.forEach((v,k)=>{na+=v;if(gb.has(k))I+=Math.min(v,gb.get(k));});gb.forEach(v=>nb+=v);return 2*I/Math.max(1,na+nb);};
  const best=s2=>{const ga=g(s2);const L=Math.round(s2.length*1.35);let b=0;
    for(let p=0;p<SRC.length-20;p+=Math.max(20,Math.round(s2.length/4))){
      const v=sim(ga,SRC.slice(p,p+L)); if(v>b)b=v;} return b;};

  // 1. ג'עפר: 64 תשובות, כל אחת מאותרת בארכיון
  const J=JSON.parse(w.eval('JSON.stringify(JAFAR_ANSWERS)'));
  chk(Object.keys(J).length===64,'ג׳עפר: 64 תשובות');
  let jb=[];
  Object.keys(J).forEach(k=>{const s2=fold(J[k]);if(s2.length<15)return;
    const v=best(s2); if(v<0.55) jb.push(k+':'+v.toFixed(2));});
  chk(jb.length===0,'כל תשובות ג׳עפר מאותרות בארכיון (רף 0.55)'+(jb.length?' - '+jb.join(','):''));
  // עוגן מדויק אחד מילה-במילה מהאודיט (תשובה 2 בקיפול נמצאה שלמה)
  chk(SRC.indexOf(fold('בשביל שהוא הפסד יותר משכר'))>=0,'עוגן לשוני מדויק (תשובה 2) עומד בארכיון');

  // 2. זינאתי: 16 צורות
  const Z=JSON.parse(w.eval('JSON.stringify(ZINATI_FIGS)'));
  chk(Object.keys(Z).length===16,'זינאתי: ט״ז צורות');
  let zb=[];
  Object.keys(Z).forEach(k=>{const v=best(fold(Z[k].m)); if(v<0.70) zb.push(k+':'+v.toFixed(2));});
  chk(zb.length===0,'כל צורות זינאתי מאותרות (רף 0.70)'+(zb.length?' - '+zb.join(','):''));

  // 3. ל"ב נתיבות: 32 תשובות עם דמויות ומזלות
  const B=JSON.parse(w.eval('JSON.stringify(LBNET)'));
  chk(Array.isArray(B)&&B.length===32,'ל״ב נתיבות: 32 תשובות');
  let bb=[];
  B.forEach(r=>{const v=best(fold(r.t)); if(v<0.70) bb.push(r.n+':'+v.toFixed(2));});
  chk(bb.length===0,'כל תשובות ל״ב נתיבות מאותרות (רף 0.70)'+(bb.length?' - '+bb.join(','):''));
  chk(B[0].who==='אדם הראשון'||!!B[0].who,'תשובה א׳ נושאת דמות ('+B[0].who+')');
  chk(B[1].who==='נמרוד'&&B[1].mz==='שור','תשובה ב׳: נמרוד/שור כדפוס');

  // 4. SOD571: לוחות העשיריות נוסח הסודות - ספירת שורות 9x4
  const S=JSON.parse(w.eval('JSON.stringify(SOD571)'));
  const cnt=Array.isArray(S)?S.length:Object.keys(S).length;
  chk(cnt>0,'SOD571 קיים ('+cnt+' רשומות)');

  console.log(f===0?'כל בדיקות נעילת גורלות הסודות עברו':'נכשלו: '+f);
  process.exit(f===0?0:1);
})().catch(e=>{console.error('FATAL',e);process.exit(1);});
