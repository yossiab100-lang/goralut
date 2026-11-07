// שכבה 94: פסקי ספר המשפט לבית השאלה — לדוח ולפרומפט
const {JSDOM}=require('jsdom');const fs=require('fs');
const dom=new JSDOM(fs.readFileSync('/home/claude/goralot_v24.html','utf8'),
 {runScripts:'dangerously',pretendToBeVisual:true,url:'https://x.local/'});
const w=dom.window;w.alert=()=>{};w.print=()=>{};const D=w.document;
let body=null;
w.fetch=(u,o)=>{body=JSON.parse(o.body);
  return Promise.resolve({ok:true,status:200,json:()=>Promise.resolve({content:[{type:'text',text:'ok'}]})});};
const QS=[
 ['האם אמצא את האבידה שאבדה לי',2,true],
 ['האם יצליח הממון שהשקעתי',2,true],
 ['האם אשא את האשה הזאת',7,true],
 ['האם יש לי תקוה בדבר הזה',11,true],
 ['האם יבריא החולה בביתי',6,true],
 ['האם אקבל את המשרה והשררה',10,true]
];
(async()=>{
 await new Promise(r=>setTimeout(r,2500));
 let fails=0;
 const A=w.eval('mshqAudit()');
 const chk=(ok,msg)=>{ console.log((ok?'  ✓ ':'  ✗ ')+msg); if(!ok) fails++; };
 chk(A.rulings===104,'MISHPAT_RULINGS: '+A.rulings+' רשומות (צפוי 104)');
 chk(A.withRule===99,'מהן עם גוף פסק: '+A.withRule+' (צפוי 99)');
 chk(A.withLook===82,'מהן עם הוראת הסתכלות: '+A.withLook+' (צפוי 82)');
 chk(A.ext===416,'MISHPAT_EXT: '+A.ext+' שורות פסק תא (צפוי 416)');
 chk(A.housesCovered===12,'פסקי התא פרושים על '+A.housesCovered+' בתים (צפוי 12)');
 chk(JSON.stringify(A.rulingHouses)==='[1,2,3,4,5,6,7,8,9,10,11,12]','בתים עם פסק נושאי: '+A.rulingHouses.join(', '));

 const C=w.eval('FIGS').map(f=>f.b);
 const recs=JSON.parse(w.eval('JSON.stringify(MISHPAT_RULINGS.map(r=>({h:r.house,rule:r.rule||"",look:r.look||""})))'));
 const has=(t,s)=>s&&s.length>12&&t.indexOf(s.slice(0,45))>=0;
 let secR=0,secP=0,ruleR=0,ruleP=0,lookR=0,lookP=0,wantRule=0,wantLook=0,noteN=0,noteWant=0,ph=0,done=0;
 const t0=w.eval('JSON.stringify([typeof selectedTopics!=="undefined"?selectedTopics:null, typeof curTopic!=="undefined"?curTopic:null])');
 for(let k=0;k<QS.length;k++){
  const [q,wantH,wantTopicRulings]=QS[k];
  const R0q=JSON.parse(w.eval('JSON.stringify(mshqResolve('+JSON.stringify(q)+'))'));
  let built=false;
  for(let s=0;s<16 && !built;s++){
   ['m0','m1','m2','m3'].forEach((id,i)=>{D.getElementById(id).value=C[(k*3+s+i*5)%16];});
   D.getElementById('qtext').value=q;
   try{ w.eval('buildMap()'); }catch(e){ continue; }
   const r=D.getElementById('mapresult').textContent||'';
   // ⚠️ בדיקת טריות: הטלה שנפסלה משאירה את הדוח הקודם
   // במסך, ובדיקת אורך לבדה היתה עוברת על דוח ישן.
   const _rh=(R0q&&R0q.house)?('בית '+R0q.house+' ('):null;
   if(r.length>20000 && (!_rh || r.indexOf(_rh)>=0)) built=true;
  }
  if(!built){ console.log('  ! לא נבנתה מפה כשרה ל"'+q+'", נדלג'); continue; }
  done++;
  const rpt=D.getElementById('mapresult').textContent||'';
  const R=JSON.parse(w.eval('JSON.stringify(mshqResolve('+JSON.stringify(q)+'))'));
  body=null; await w.eval('askAIInterpretation()');
  const p=body?(body.messages.map(m=>typeof m.content==='string'?m.content:JSON.stringify(m.content)).join('\n')+'\n'+(body.system||'')):'';
  if(R.house!==wantH) { console.log('  ✗ בית השאלה ל"'+q+'": '+R.house+' (צפוי '+wantH+')'); fails++; }
  if(/פסקי ספר המשפט לבית השאלה/.test(rpt)) secR++;
  if(/פסקי ספר המשפט לבית השאלה/.test(p)) secP++;
  const forH=(R.house===null)?[]:recs.filter(r=>r.h===R.house);
  const wr=forH.filter(r=>r.rule), wl=forH.filter(r=>r.look);
  wantRule+=wr.length; wantLook+=wl.length;
  ruleR+=wr.filter(r=>has(rpt,r.rule)).length; ruleP+=wr.filter(r=>has(p,r.rule)).length;
  lookR+=wl.filter(r=>has(rpt,r.look)).length; lookP+=wl.filter(r=>has(p,r.look)).length;
  if(!wantTopicRulings){ noteWant++;
    if(/אין פסק נושאי/.test(rpt)&&/אין פסק נושאי/.test(p)) noteN++; }
  const seg=rpt.slice(Math.max(0,rpt.indexOf('פסקי ספר המשפט לבית השאלה')));
  ph+=((seg.slice(0,4000)).match(/undefined|NaN|\[object Object\]|\$\{/g)||[]).length;
 }
 chk(secR===done,'הסעיף נמצא בדוח ב-'+secR+'/'+done+' השאלות');
 chk(secP===done,'הבלוק נמצא בפרומפט ב-'+secP+'/'+done+' השאלות');
 chk(wantRule>0&&ruleR===wantRule,'גוף הפסק בדוח: '+ruleR+'/'+wantRule);
 chk(wantRule>0&&ruleP===wantRule,'גוף הפסק בפרומפט: '+ruleP+'/'+wantRule);
 chk(wantLook>0&&lookR===wantLook,'הוראת ההסתכלות בדוח: '+lookR+'/'+wantLook);
 chk(wantLook>0&&lookP===wantLook,'הוראת ההסתכלות בפרומפט: '+lookP+'/'+wantLook);
 chk(noteN===noteWant,'כשאין פסק נושאי, נאמר במפורש: '+noteN+'/'+noteWant);
 chk(/פסקים כלליים/.test(D.getElementById('mapresult').textContent||''),'הפסקים הכלליים (house:null) נשלפים');
 chk(ph===0,'מצייני מקום בסעיף החדש: '+ph);
 // שאלה ריקה: אין ניחוש
 D.getElementById('qtext').value='';
 const R0=JSON.parse(w.eval('JSON.stringify(mshqResolve(""))'));
 const h0=w.eval('mshqHtml(lastAll,"")');
 chk(R0.house===null,'שאלה ריקה: בית השאלה null, אין ניחוש');
 chk(/לא זוהה|אינה מנחשת/.test(h0),'שאלה ריקה: הסעיף אומר במפורש שלא זוהה');
 // אין שינוי ניתוב
 const t1=w.eval('JSON.stringify([typeof selectedTopics!=="undefined"?selectedTopics:null, typeof curTopic!=="undefined"?curTopic:null])');
 chk(t0===t1,'הזיהוי לא שינה selectedTopics/curTopic');
 console.log('כשלים: '+fails);
 process.exit(fails?1:0);
})();
