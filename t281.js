// שכבה 281: תג הבדיקה העצמית הגלוי
const {JSDOM}=require('jsdom');const fs=require('fs');
const dom=new JSDOM(fs.readFileSync('/home/claude/goralot_v24.html','utf8'),
  {runScripts:'dangerously',pretendToBeVisual:true,url:'https://x.local/'});
const w=dom.window; w.alert=()=>{}; w.print=()=>{};
(async()=>{
  await new Promise(r=>setTimeout(r,5200));
  let f=0; const d=w.document;
  const chk=(ok,m)=>{console.log((ok?'  OK ':'  !! ')+m);if(!ok)f++;};

  const r=JSON.parse(w.eval('JSON.stringify(window.__selfCheck281||null)'));
  chk(!!r,'הבדיקה העצמית רצה בטעינה');
  chk(r&&r.ok===true,'כל בדיקות הליבה ירוקות: '+(r?r.checks.length:0)+' בדיקות, '+(r?r.bad.length:'-')+' כשלים');
  chk(r&&r.checks.length>=10,'לפחות 10 בדיקות ליבה');
  const b=d.getElementById('self-check-badge');
  chk(!!b&&b.style.display!=='none'&&/תקין/.test(b.textContent),'התג הירוק מוצג: '+(b?b.textContent:'-'));
  // לחיצה פותחת פירוט
  b.onclick();
  const dd=d.getElementById('self-check-detail');
  chk(dd.style.display==='block'&&/FIGMAP|הצורות/.test(dd.textContent)&&/ג׳עפר/.test(dd.textContent),'הפירוט נפתח בלחיצה');
  b.onclick();
  chk(dd.style.display==='none','ולחיצה שנייה סוגרת');
  // סימולציית שבר: הרס לוח ← הבדיקה מאדימה
  const r2=JSON.parse(w.eval('(function(){var keep=ROFE30; ROFE30=ROFE30.slice(0,5); var x=selfCheck281(); ROFE30=keep; return JSON.stringify(x);})()'));
  chk(r2.ok===false&&r2.bad.some(x=>/הרופא/.test(x.name)),'שבר מדומה בלוח מתגלה');

  console.log(f===0?'כל בדיקות שכבה 281 עברו':'נכשלו: '+f);
  process.exit(f===0?0:1);
})().catch(e=>{console.error('FATAL',e);process.exit(1);});
