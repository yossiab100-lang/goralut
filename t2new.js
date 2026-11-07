// t2new - מפות הסתירה הקפואות (שוחזר 7.11; ה-t2 המקורי אבד עם המכולה).
// 12 מפות דטרמיניסטיות שבהן הכשרות והציון מושכים לכיוונים שונים, קפואות מן
// המנוע המאומת של שכבה 305 (הגרסה הירוקה 264/264 שנמסרה לבעל הבית):
// כשרות (פסולה/חשודה/מאושרת), ציון ופסק מדויקים. העיקרון המוכרע: הכשרות
// היא ספירת כללים מצוטטים והיא גוברת על הציון בחובת ההגשה; שינוי באחד
// מהם בלי עדכון מכוון כאן = רגרסיה. גם ההתפלגות על 300 מפות קבועות קפואה.
const {JSDOM}=require('jsdom');const fs=require('fs');
const dom=new JSDOM(fs.readFileSync('/home/claude/goralot_v24.html','utf8'),
  {runScripts:'dangerously',pretendToBeVisual:true,url:'https://x.local/'});
const w=dom.window; w.alert=()=>{}; w.print=()=>{};
const FROZEN2=[
 [["1000","0001","1101","0100"],"פסולה",63,"כן, עם סייגים"],
 [["0001","1100","1110","0100"],"פסולה",65.5,"כן, עם סייגים"],
 [["1101","1101","1100","1110"],"פסולה",73,"כן, עם סייגים"],
 [["1111","0011","0110","0010"],"פסולה",27,"לא כדאי כרגע"],
 [["1110","0110","1100","0100"],"פסולה",18.5,"לא — לא עת לפעול"],
 [["1001","0110","1001","0101"],"חשודה",78,"כן — הגורל מסמן לטובה"],
 [["1100","0100","1001","0010"],"חשודה",80.5,"כן — הגורל מסמן לטובה"],
 [["0011","1010","1001","1011"],"חשודה",22.5,"לא — לא עת לפעול"],
 [["1101","1010","0010","0110"],"מאושרת",34,"לא כדאי כרגע"],
 [["0110","1000","1001","1000"],"מאושרת",39.5,"לא כדאי כרגע"],
 [["1000","1110","0111","0010"],"מאושרת",75,"כן — הגורל מסמן לטובה"],
 [["0100","0010","1011","1110"],"מאושרת",75,"כן — הגורל מסמן לטובה"],
];
const DIST_FROZEN={'פסולה':132,'מאושרת':78,'חשודה':90}; // על 300 המפות, בשעה הקבועה 20.10 13:00 (צדק)
(async()=>{
  await new Promise(r=>setTimeout(r,3000));
  let f=0;
  const chk=(ok,m)=>{console.log((ok?'  OK ':'  !! ')+m);if(!ok)f++;};
  // קיבוע שעת ההטלה (כלל צורת השעה תלוי בכוכב השעה): 20.10.2026 13:00 -> שעת צדק
  const _d=w.document, _dv=_d.getElementById('dt-date'), _tv=_d.getElementById('dt-time');
  if(_dv) _dv.value='2026-10-20'; if(_tv) _tv.value='13:00';
  w.eval(`window.__mk=function(m){
    var sons=[0,1,2,3].map(function(r){return m.map(function(x){return x[r];}).join('');});
    var all=m.concat(sons);
    all.push(combine(all[0],all[1]),combine(all[2],all[3]),combine(all[4],all[5]),combine(all[6],all[7]));
    all.push(combine(all[8],all[9]),combine(all[10],all[11]));
    all.push(combine(all[12],all[13]));
    all.push(combine(all[14],all[0]));
    return all;
  };
  window.__eval1=function(m){
    var all=__mk(m);
    var rel=calcReliability(all);
    var v=calcMasterVerdict(all,'general');
    var K=kashrutOne(rel,all);
    return {k:(K&&K.status)||'?', s:v.score, v:v.verdict, ob:(K&&K.obligation)||''};
  };`);

  // 1. 12 מפות הסתירה: כשרות+ציון+פסק מדויקים
  FROZEN2.forEach(([m,k,s,v],i)=>{
    const r=JSON.parse(w.eval(`JSON.stringify(__eval1(${JSON.stringify(m)}))`));
    chk(r.k===k&&r.s===s&&r.v===v,
      'מפה '+(i+1)+' ['+m.join(' ')+']: '+r.k+' / '+r.s+' / '+r.v
      +(r.k===k&&r.s===s&&r.v===v?'':(' — צפוי: '+k+' / '+s+' / '+v)));
  });

  // 2. העיקרון המוכרע: פסולה עם ציון גבוה עדיין אוסרת פסק מחייב,
  //    ומאושרת עם ציון נמוך עדיין מגישה את הפסק בלי סייג כשרות מומצא.
  const hi=JSON.parse(w.eval(`JSON.stringify(__eval1(${JSON.stringify(FROZEN2[0][0])}))`));
  chk(/אין להגיש פסק מחייב/.test(hi.ob),'פסולה בציון 63: החובה נשארת "אין להגיש פסק מחייב"');
  const lo=JSON.parse(w.eval(`JSON.stringify(__eval1(${JSON.stringify(FROZEN2[8][0])}))`));
  chk(/הפסק ניתן\. אל תמציא סייג/.test(lo.ob),'מאושרת בציון 34: הפסק ניתן בלי סייג מומצא');

  // 3. ההתפלגות הקפואה על 300 המפות הדטרמיניסטיות
  const figOf=n=>((n>>>3)&1)+''+((n>>>2)&1)+''+((n>>>1)&1)+''+(n&1);
  const by={};
  let taken=0;
  for(let i=0;i<4096&&taken<300;i++){
    const h=(i*2654435761)>>>0;
    const m=[figOf((h>>>12)&15),figOf((h>>>8)&15),figOf((h>>>4)&15),figOf(h&15)];
    if(m.some(x=>x==='0000')) continue;
    const r=JSON.parse(w.eval(`JSON.stringify(__eval1(${JSON.stringify(m)}))`));
    by[r.k]=(by[r.k]||0)+1; taken++;
  }
  chk(JSON.stringify(by)===JSON.stringify(DIST_FROZEN),
    'התפלגות 300 המפות קפואה: '+JSON.stringify(by));

  console.log(f===0?'כל בדיקות מפות הסתירה הקפואות עברו':'נכשלו: '+f);
  process.exit(f===0?0:1);
})().catch(e=>{console.error('FATAL',e);process.exit(1);});
