// t295 (קפוא, בעקבות ניסוי המוטציה של סבב 3): שומר שכבת הניקוד והפסיקה.
// המוטציות ששרדו: M1 היפוך score>=75, M3 הזזת סף 58, M2 שינוי ערך FIG_SCORE,
// M8 סחיפת אחד משני עותקי masterDir. הבדיקה כאן תופסת את ארבעתן:
// 9 מפות דטרמיניסטיות קפואות (אחת לכל רצועה + אחת על כל סף בדיוק) עם ציון
// ופסק מדויקים, checksum קפוא של FIG_SCORE, וזהות שני עותקי masterDir במקור.
// שינוי מודע בניקוד/בספים = לעדכן כאן בכוונה, כדגם t2 הקפוא.
const {JSDOM}=require('jsdom');const fs=require('fs');
const SRC=fs.readFileSync('/home/claude/goralot_v24.html','utf8');
const dom=new JSDOM(SRC,{runScripts:'dangerously',pretendToBeVisual:true,url:'https://x.local/'});
const w=dom.window; w.alert=()=>{}; w.print=()=>{};
const FROZEN=[
  // [mothers, score, verdict]
  [['1000','1000','1000','1000'], 82,   'כן — הגורל מסמן לטובה'],   // רצועת 75+
  [['1000','1000','1001','1010'], 75,   'כן — הגורל מסמן לטובה'],   // בדיוק על סף 75
  [['1000','1000','1000','1010'], 64,   'כן, עם סייגים'],            // רצועת 58
  [['1000','1000','1101','0010'], 58.5, 'כן, עם סייגים'],            // צמוד לסף 58 (תופס 58->59)
  [['1000','1000','1000','1001'], 55.5, 'אולי — תלוי בנסיבות'],      // רצועת 42
  [['1000','1000','1001','1100'], 42,   'אולי — תלוי בנסיבות'],      // בדיוק על סף 42
  [['1000','1000','1000','1101'], 37,   'לא כדאי כרגע'],             // רצועת 25
  [['1000','1001','1010','1011'], 25,   'לא כדאי כרגע'],             // בדיוק על סף 25
  [['1000','1000','1000','1100'], 22.5, 'לא — לא עת לפעול'],         // מתחת ל-25
];
const FIG_SCORE_CHECKSUM='-525416169|604'; // hash|אורך JSON, הוקפא 2.11.2026
(async()=>{
  await new Promise(r=>setTimeout(r,3000));
  let f=0;
  const chk=(ok,m)=>{console.log((ok?'  OK ':'  !! ')+m);if(!ok)f++;};

  // 1. תשע המפות הקפואות: ציון ופסק מדויקים
  w.eval(`window.__mk295=function(m){
    var sons=[0,1,2,3].map(function(r){return m.map(function(x){return x[r];}).join('');});
    var all=m.concat(sons);
    all.push(combine(all[0],all[1]),combine(all[2],all[3]),combine(all[4],all[5]),combine(all[6],all[7]));
    all.push(combine(all[8],all[9]),combine(all[10],all[11]));
    all.push(combine(all[12],all[13]));
    all.push(combine(all[14],all[0]));
    return all;
  };`);
  FROZEN.forEach(([m,score,verdict])=>{
    const r=JSON.parse(w.eval(`JSON.stringify((function(){var v=calcMasterVerdict(__mk295(${JSON.stringify(m)}),'general');return {s:v.score,v:v.verdict};})())`));
    chk(r.s===score&&r.v===verdict,'['+m.join(',')+'] ציון '+r.s+' (צפוי '+score+') · "'+r.v+'"');
  });

  // 2. FIG_SCORE קפוא (תופס M2: שינוי ערך בודד)
  const cs=w.eval(`(function(){var s=JSON.stringify(FIG_SCORE),h=0;for(var i=0;i<s.length;i++){h=((h<<5)-h+s.charCodeAt(i))|0;}return h+'|'+s.length;})()`);
  chk(cs===FIG_SCORE_CHECKSUM,'FIG_SCORE checksum קפוא ('+cs+')');

  // 3. masterDir מאוחד (שכבה 296): הגדרה אחת, שני אתרי קריאה, אפס עותקים ישנים
  const defN=SRC.split("function masterDir296(masterScore){").length-1;
  const callN=SRC.split("var masterDir=masterDir296(masterScore);").length-1;
  const oldN=SRC.split("(masterScore>=58?1:(masterScore<42?-1:0))").length-1;
  chk(defN===1&&callN===2&&oldN===1,'masterDir296: הגדרה 1 ('+defN+'), קריאות 2 ('+callN+'), הביטוי רק בהגדרה ('+oldN+')');
  chk(w.eval('masterDir296(58)')===1&&w.eval('masterDir296(57.9)')===0&&w.eval('masterDir296(42)')===0&&w.eval('masterDir296(41.9)')===-1&&w.eval('masterDir296(null)')===null,'masterDir296 בקווי הגבול');

  // 4. ארבעת הספים הקנוניים מופיעים במפוי הפסק (תופס שינוי סף גס)
  chk(SRC.indexOf("if(score>=75){ verdict='כן — הגורל מסמן לטובה'")>=0,'סף 75 במקומו');
  chk(SRC.indexOf("else if(score>=58){ verdict='כן, עם סייגים'")>=0,'סף 58 במקומו');
  chk(SRC.indexOf("else if(score>=42){ verdict='אולי — תלוי בנסיבות'")>=0,'סף 42 במקומו');
  chk(SRC.indexOf("else if(score>=25){ verdict='לא כדאי כרגע'")>=0,'סף 25 במקומו');

  console.log(f===0?'כל בדיקות t295 (שומר הניקוד) עברו':'נכשלו: '+f);
  process.exit(f===0?0:1);
})().catch(e=>{console.error('FATAL',e);process.exit(1);});
