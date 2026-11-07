// שכבה 103: פסקי הספר שהתקיימו במפה
const {JSDOM}=require('jsdom');const fs=require('fs');
const dom=new JSDOM(fs.readFileSync('/home/claude/goralot_v24.html','utf8'),{runScripts:'dangerously',pretendToBeVisual:true,url:'https://x.local/'});
const w=dom.window;w.alert=()=>{};w.print=()=>{};const D=w.document;
let body=null;w.fetch=(u,o)=>{body=JSON.parse(o.body);return Promise.resolve({ok:true,status:200,json:()=>Promise.resolve({content:[{type:'text',text:'ok'}]})});};
(async()=>{ await new Promise(r=>setTimeout(r,2700));
 let f=0; const chk=(ok,m)=>{ console.log((ok?'  ✓ ':'  ✗ ')+m); if(!ok) f++; };
 const q=e=>w.eval(e);
 const A=JSON.parse(q('JSON.stringify(bookRulingsAudit())'));
 chk(A.records===15,'פסקים עם רשימות צורות: '+A.records+' (צפוי 15)');
 chk(A.duplicates===0,'כפילויות בתוך פסק: '+A.duplicates);
 chk(A.fullCoverage===2,'מכסים את כל 16 הצורות: '+A.fullCoverage+' (חיים ארוכים, טהור או טמא)');
 D.getElementById('dt-date').value='2026-10-18'; D.getElementById('dt-time').value='09:20';
 const C=q('FIGS').map(x=>x.b);
 // over 16 casts: every record returns either an answer or a declared gap, never silence
 let n=0,ans=0,gap=0,bad=0;
 for(let s=0;s<16;s++){ ['m0','m1','m2','m3'].forEach((id,i)=>{D.getElementById(id).value=C[(s+i*5)%16];});
  const all=q('(function(){try{return JSON.stringify(lastAll)}catch(e){return null}})()');
  D.getElementById('qtext').value='האם יהיו לי חיים ארוכים'; try{q('buildMap()')}catch(e){continue}
  if((D.getElementById('mapresult').textContent||'').length<20000) continue;
  const R=JSON.parse(q('JSON.stringify(bookRulingsApply(lastAll))')); n++;
  R.forEach(x=>{ if(x.answer) ans++; else if(x.gap) gap++; else bad++; });
 }
 chk(n>=8,'הטלות כשרות שנבדקו: '+n);
 chk(bad===0,'כל פסק מחזיר תשובה או פער מוצהר: תשובות '+ans+', פערים '+gap+', שתיקה '+bad);
 // the full-coverage record always answers
 const R=JSON.parse(q('JSON.stringify(bookRulingsApply(lastAll))'));
 const life=R.find(x=>/חיים, אם ארוכים/.test(x.topic));
 chk(!!life&&!!life.answer,'"חיים, אם ארוכים" [347] תמיד פוסק: '+(life?life.answer:'-'));
 // the answer is the book's own list label containing the figure
 const rec=JSON.parse(q('JSON.stringify(MISHPAT_RULINGS.find(r=>/חיים, אם ארוכים/.test(r.topic)))'));
 const L=rec.lists.find(l=>l.q===life.answer);
 chk(!!L&&L.figs.indexOf(life.fig)>=0,'והתשובה היא הרשימה שבה הצורה '+life.fig+' נקובה בספר');
 const rpt=D.getElementById('mapresult').textContent||'';
 chk(/פסקי הספר שהתקיימו במפה הזאת/.test(rpt),'הסעיף בדוח');
 chk(rpt.indexOf('תשובת הספר: '+life.answer)>=0,'ותשובת הספר מודפסת כלשונה');
 body=null; await q('askAIInterpretation()');
 const p=body?(body.messages.map(m=>typeof m.content==='string'?m.content:JSON.stringify(m.content)).join('\n')):'';
 chk(/פסקי הספר שהתקיימו במפה הזאת/.test(p)&&/פסק הספר קודם/.test(p),'הבלוק בפרומפט, ופסק הספר קודם לשקלול');
 console.log('כשלים: '+f); process.exit(f?1:0);
})();
