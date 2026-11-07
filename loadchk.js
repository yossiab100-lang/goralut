// loadchk.js - בדיקת טעינה מהירה (שוחזר 7.11): node loadchk.js [קובץ]
// עובר על הקובץ (ברירת מחדל: goralot_v24.html), מוודא שהאפליקציה עולה,
// שכל האודיטים הרשומים ירוקים, ושאין שגיאות קונסול בזמן הטעינה.
const {JSDOM,VirtualConsole}=require('jsdom');const fs=require('fs');
const FILE=process.argv[2]||'/home/claude/goralot_v24.html';
const errs=[];
const vc=new VirtualConsole();
vc.on('jsdomError',e=>{ if(!/Not implemented/.test(String(e&&e.message)))errs.push(String(e&&e.message).slice(0,160)); });
vc.on('error',(...a)=>errs.push(a.map(String).join(' ').slice(0,160)));
const dom=new JSDOM(fs.readFileSync(FILE,'utf8'),
  {runScripts:'dangerously',pretendToBeVisual:true,url:'https://x.local/',virtualConsole:vc});
const w=dom.window; w.alert=()=>{}; w.print=()=>{};
setTimeout(()=>{
  let f=0; const chk=(ok,m)=>{console.log((ok?'  OK ':'  !! ')+m);if(!ok)f++;};
  try{
    chk(w.eval("typeof APP_BUILD_INFO==='object'")&&w.eval('APP_BUILD_INFO.layer')>=305,
      'APP_BUILD_INFO: שכבה '+w.eval('APP_BUILD_INFO.layer'));
    chk(Object.keys(w.eval('FIGMAP')).length===16,'FIGMAP: 16 צורות');
    chk(w.eval("typeof buildMap==='function'&&typeof buildReport==='function'"),'מנועי המפה והדוח');
    const ra=w.eval('runAllAudits285()');
    chk(ra.ok===true,'רשם האודיטים: '+ra.results.length+' אודיטים ירוקים');
    ra.results.forEach(r=>{ if(!r.ok) console.log('     ✗ '+r.name+': '+(r.verdict||'')); });
    chk(errs.length===0,'אפס שגיאות קונסול בטעינה'+(errs.length?(' ('+errs[0]+')'):''));
  }catch(e){ console.log('  !! חריגה: '+e.message); f++; }
  console.log(f===0?'LOAD_OK - הקובץ עולה נקי':'LOAD_BAD: '+f+' כשלים');
  process.exit(f===0?0:1);
},3500);
