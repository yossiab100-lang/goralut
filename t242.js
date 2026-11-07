// שכבה 242: מנגנון סריקת י׳ הכללים כפעולה חישובית
const {JSDOM}=require('jsdom');const fs=require('fs');
const dom=new JSDOM(fs.readFileSync('/home/claude/goralot_v24.html','utf8'),{runScripts:'dangerously',pretendToBeVisual:true,url:'https://x.local/'});
const w=dom.window;w.alert=()=>{};w.print=()=>{};const D=w.document;
(async()=>{ await new Promise(r=>setTimeout(r,2700));
 let f=0; const chk=(ok,m)=>{ console.log((ok?'  ✓ ':'  ✗ ')+m); if(!ok) f++; };
 const q=e=>w.eval(e);
 // Direct call
 const all = ['1010','1100','0101','0011','1001','0111','0110','0010','1111','1101','1011','0000','0100','1000','0001','1110'];
 const scan = w.calcKacholScan(all, 2, 'money');
 chk(scan && scan.length === 10, '10 כללים סורקים (' + (scan ? scan.length : 0) + ')');
 scan.forEach((r,i) => {
   chk(r.n === i+1 && r.name && r.status && r.txt, 'כלל ' + r.n + ' תקין: ' + r.name + ' [' + r.status + ']');
 });
 // Audit
 const a = w.kacholScanAudit();
 chk(a.ok, 'אודיט: ' + a.verdict);
 // Build a map and verify dashboard shows up
 D.getElementById('dt-date').value='2026-10-18'; D.getElementById('dt-time').value='09:20';
 ['m0','m1','m2','m3'].forEach((id,i)=>{D.getElementById(id).value=['1010','1100','0101','0011'][i];});
 D.getElementById('qtext').value='האם ארוויח בעסק הזה'; w.eval('buildMap()');
 const rc = D.getElementById('reportcontent').textContent;
 chk(/מצב סריקה - 20 כללי המקורות|מצב סריקה - י׳ הכללים של כחול הים/.test(rc), 'הלוח מופיע בדוח');
 chk(/הצורה והבית/.test(rc) && /צורת השעה בבית השאלה/.test(rc), 'כל 10 הכללים בדוח');
 // Prompt
 let body=null; w.fetch=(u,o)=>{body=JSON.parse(o.body);return Promise.resolve({ok:true,status:200,json:()=>Promise.resolve({content:[{type:'text',text:'ok'}]})});};
 await w.eval('askAIInterpretation()');
 const p = body ? (body.messages.map(m=>typeof m.content==='string'?m.content:JSON.stringify(m.content)).join('\n')) : '';
 chk(/מצב סריקה - 20 כללי המקורות|מצב סריקה - י׳ הכללים של כחול הים/.test(p), 'הלוח בפרומפט');
 chk(/כלל 1 \(הצורה והבית\)/.test(p), 'כלל 1 בפרומפט');
 chk(/כלל 10 \(צורת השעה בבית השאלה\)/.test(p), 'כלל 10 בפרומפט');
 console.log('כשלים: '+f); process.exit(f?1:0);
})();
