// שכבה 245: הרחבת מנגנון הסריקה ל-20 כללים (10 כחול הים + 10 משלימים)
const {JSDOM}=require('jsdom');const fs=require('fs');
const dom=new JSDOM(fs.readFileSync('/home/claude/goralot_v24.html','utf8'),
  {runScripts:'dangerously',pretendToBeVisual:true,url:'https://x.local/'});
const w=dom.window; w.alert=()=>{}; w.print=()=>{};
const D=w.document;
(async()=>{
  await new Promise(r=>setTimeout(r,2700));
  let f=0;
  const chk=(ok,m)=>{ console.log((ok?'  OK ':'  !! ')+m); if(!ok) f++; };

  const all = ['1010','1100','0101','0011','1001','0111','0110','0010','1111','1101','1011','0000','0100','1000','0001','1110'];

  const kScan = w.calcKacholScan(all, 2, 'money');
  chk(kScan && kScan.length === 10, 'kacholScan: 10 rules');

  const cScan = w.calcCompanionScan(all, 2, 'money');
  chk(cScan && cScan.length === 10, 'companionScan: 10 rules (got ' + (cScan?cScan.length:0) + ')');

  const fScan = w.calcFullScan(all, 2, 'money');
  chk(fScan && fScan.length === 20, 'fullScan: 20 rules total');

  // Every rule has n, name, status, txt
  const allOk = fScan.every(r => r.n && r.name && r.status && r.txt);
  chk(allOk, 'כל 20 הכללים מכילים n, name, status, txt');

  // Numbers 1-20 are present
  const nums = fScan.map(r => r.n).sort((a,b)=>a-b);
  const expected = Array.from({length:20}, (_,i)=>i+1);
  chk(JSON.stringify(nums) === JSON.stringify(expected), 'כללים ממוספרים 1-20');

  // Status values valid
  const validStatus = fScan.every(r => ['OK','!','W',w.String.fromCharCode(0x2713),w.String.fromCharCode(0x2717),w.String.fromCharCode(0x26A0)].includes(r.status));
  chk(validStatus, 'כל סטטוס בעל ערך תקין');

  // Audit
  const audit = w.fullScanAudit();
  chk(audit && audit.ok, 'audit: ' + (audit?audit.verdict:'FAIL'));

  // Build a map and check the full scan appears in report
  D.getElementById('dt-date').value='2026-10-22';
  D.getElementById('dt-time').value='12:00';
  ['m0','m1','m2','m3'].forEach((id,i)=>{D.getElementById(id).value=['1010','1100','0101','0011'][i];});
  D.getElementById('qtext').value='האם ארוויח ממון רב';
  w.eval('buildMap()');
  const rc = D.getElementById('reportcontent').textContent;
  chk(/20 כללי המקורות/.test(rc), 'הכותרת החדשה "20 כללי המקורות" מופיעה בדוח');
  chk(/כלל 11|מדרגת הצורה/.test(rc), 'כלל 11 (מדרגת הצורה) מופיע');
  chk(/כלל 20|ז.*דברים הנצרכים|נצרכים לדעת/.test(rc), 'כלל 20 (ז דברים) מופיע');

  // Build prompt
  let body=null;
  w.fetch=(u,o)=>{body=JSON.parse(o.body);return Promise.resolve({ok:true,status:200,json:()=>Promise.resolve({content:[{type:'text',text:'ok'}]})});};
  await w.eval('askAIInterpretation()');
  const p = body ? (body.messages.map(m=>typeof m.content==='string'?m.content:JSON.stringify(m.content)).join('\n')) : '';
  chk(/20 כללי המקורות/.test(p), 'הפרומפט מכיל "20 כללי המקורות"');
  chk(/כלל 11.*מדרגת הצורה/.test(p), 'הפרומפט מכיל כלל 11');
  chk(/כלל 20.*נצרכים|כלל 20.*ז.*דברים/.test(p), 'הפרומפט מכיל כלל 20');

  console.log('כשלים: '+f);
  process.exit(f?1:0);
})();
