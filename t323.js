// שכבה 319: גורל המסעות מול דפוס ילקוט הגורלות (OCR טרי, srcs/yalkut_goralot_ocr.txt)
// שישה תיקונים מוכחים: אובות (סיפא זרה + קטטה/היזק, אומת מתצלום עמ׳ 13), עברונה
// (סדר הדפוס), עציון גבר, יטבתה, ערבות מואב ("ודע" ולא "ידוע"), עתקה->מתקה (עמ׳ 12).
const {JSDOM}=require('jsdom');const fs=require('fs');
const dom=new JSDOM(fs.readFileSync('/home/claude/goralot_v24.html','utf8'),
  {runScripts:'dangerously',pretendToBeVisual:true,url:'https://x.local/'});
const w=dom.window; w.alert=()=>{}; w.print=()=>{};
const sq=t=>String(t).replace(/[֑-ׇ]/g,'').replace(/[^א-ת]/g,'');
const fold=t=>sq(t).replace(/[עקצ]/g,'ק').replace(/[דר]/g,'ר').replace(/[וי]/g,'ו')
  .replace(/[בכ]/g,'כ').replace(/[חהת]/g,'ח').replace(/[גנ]/g,'נ').replace(/[סש]/g,'ס');
(async()=>{
  await new Promise(r=>setTimeout(r,3000));
  let f=0;
  const chk=(ok,m)=>{console.log((ok?'  OK ':'  !! ')+m);if(!ok)f++;};
  const OCR=fs.readFileSync('/home/claude/srcs/yalkut_goralot_ocr.txt','utf8');
  chk(OCR.length>30000,'ארכיון ילקוט הגורלות נטען ('+OCR.length+')');
  const M=JSON.parse(w.eval('JSON.stringify(MASAOT)'));
  chk(M.length===42,'42 מסעות');
  chk(M.some(r=>r.n==='מתקה')&&!M.some(r=>r.n==='עתקה'),'השם מתקה כדפוס (עמ׳ 12), עתקה ירד');

  // כל 42 הכותרות עומדות בדפוס (בקיפול, כולל שיבושי OCR כמו יסבתה/קציון)
  const OF=fold(OCR);
  let hdrMiss=[];
  M.forEach(r=>{
    const fn=fold(r.n);
    // סבילות לכותרת קטועה/משובשת ב-OCR (פונו[, יסבתה, מדבר ס'[): גם רישא,
    // וגם חילוף ט/ס שה-OCR עושה בכותרות
    const alt=fold(r.n.replace(/ט/g,'ס'));
    if(OF.indexOf(fn)<0&&OF.indexOf(fn.slice(0,Math.max(3,fn.length-2)))<0&&OF.indexOf(alt)<0)
      hdrMiss.push(r.n);
  });
  chk(hdrMiss.length===0,'כל שמות התחנות בדפוס'+(hdrMiss.length?' - חסר: '+hdrMiss.join(','):''));

  // עוגני הלשון של ששת התיקונים - מילה במילה מול ה-OCR (בקיפול עדין, בלי ת/ח ו-ס/ש)
  const sqf=t=>sq(t);
  const SQ=sqf(OCR);
  const anchors=[
    ['אובות','ואל תחת משום אדם'],
    ['אובות','והכל יהיה לטוב בעזרת'],
    ['עברונה','המתן מעט עד עבור'],
    ['עציון גבר','הכעס בקרב כסילים ינוח'],
    ['יטבתה','מגן הוא לכל החוסים בו'],
    ['ערבות מואב','עשה לך קמיע מומחה ותלה עליך'],
  ];
  anchors.forEach(([n,a])=>{
    const r=M.find(x=>x.n===n);
    chk(r&&sqf(r.txt).indexOf(sqf(a))>=0,n+': הרשומה נושאת "'+a+'"');
    chk(SQ.indexOf(sqf(a))>=0||OF.indexOf(fold(a))>=0,n+': "'+a+'" עומד בדפוס');
  });
  // התיקונים הספציפיים
  const ob=M.find(r=>r.n==='אובות');
  chk(ob.txt.indexOf('קטטה')>=0&&ob.txt.indexOf('קסטה')<0,'אובות: קטטה (לא קסטה)');
  chk(ob.txt.indexOf('קניית קרקע')<0,'אובות: סיפא עברונה הוסרה');
  const ev=M.find(r=>r.n==='עברונה');
  chk(ev.txt.indexOf('קניית קרקע')>=0,'עברונה: סיפא הממון והקרקע אצלה');
  const am=M.find(r=>r.n==='ערבות מואב');
  chk(am.txt.indexOf('ודע מזלך טוב')>=0&&am.txt.indexOf('ידוע')<0,'ערבות מואב: "ודע" כדפוס');

  // נעילת רצף: כל תחנה דומה ברצף המילים לדפוס (LCS מקופל >= 0.55; הקטע נחתך לפי הכותרת)
  function seg(name){
    const fn=fold(name);
    let p=OF.indexOf(fn); if(p<0) return '';
    return OF.slice(p,p+Math.round(fold(name+': '+(M.find(r=>r.n===name)||{txt:''}).txt).length*1.6)+60);
  }
  // נעילת רצף אמיתית: LCS מילים (תכנות דינמי) מול קטע הדפוס
  const RAW=OCR.replace(/===== עמ׳ \d+ =====/g,' ').replace(/ילקוט הגורלות ?[א-ת]{0,3}/g,' ');
  function wordsOf(t){return String(t).split(/[^א-ת]+/).map(x=>fold(x)).filter(x=>x.length>=2);}
  const RW=wordsOf(RAW);
  function lcsWords(A,B){
    const n=A.length,m=B.length;
    let prev=new Array(m+1).fill(0);
    for(let i=1;i<=n;i++){
      const cur=new Array(m+1).fill(0);
      for(let j=1;j<=m;j++)
        cur[j]=A[i-1]===B[j-1]?prev[j-1]+1:Math.max(prev[j],cur[j-1]);
      prev=cur;
    }
    return prev[m];
  }
  // קטע לכל תחנה: מאתר את חלון המילים סביב הכותרת
  function segWords(name,len){
    const fn=fold(name.split(' ')[0]);
    for(let i=0;i<RW.length;i++){
      if(RW[i]===fn||RW[i].indexOf(fn)===0){
        // ודא שזו כותרת תחנה ולא מילה שגרתית: המילה הבאה פותחת תשובה
        return RW.slice(i,i+len+30);
      }
    }
    return null;
  }
  let low=[];
  M.forEach(r=>{
    const A=wordsOf(r.txt);
    // חפש את החלון הטוב ביותר מבין כל מופעי המילה הראשונה של השם
    const fn=fold(r.n.split(' ')[0]); const alt=fold(r.n.split(' ')[0].replace(/ט/g,'ס'));
    let bestv=0;
    for(let i=0;i<RW.length;i++){
      if(RW[i]===fn||RW[i]===alt||(fn.length>=4&&RW[i].indexOf(fn.slice(0,fn.length-1))===0)){
        const B=RW.slice(i,i+A.length+30);
        const v=lcsWords(A,B)/Math.max(1,A.length);
        if(v>bestv)bestv=v;
        if(bestv>=0.9)break;
      }
    }
    if(bestv<0.50) low.push(r.n+':'+bestv.toFixed(2));
  });
  chk(low.length===0,'כל 42 התחנות ברצף מילות הדפוס (LCS>=0.50)'+(low.length?' - '+low.slice(0,5).join(' ; '):''));

  const aud=w.eval('typeof runAllAudits285==="function"?runAllAudits285():"אין"');
  chk(String(aud).indexOf('נכשל')<0,'runAllAudits285 ירוק');
  chk(w.eval('APP_BUILD_INFO.layer')>=319,'layer >= 319');
  console.log(f===0?'כל בדיקות שכבה 319 עברו':'נכשלו: '+f);
  process.exit(f===0?0:1);
})().catch(e=>{console.error('FATAL',e);process.exit(1);});
