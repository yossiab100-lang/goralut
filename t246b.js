// שכבה 246b: בדיקת קבוצות התכנסות - דגלי אמינות ממקורות חופפים
const {JSDOM}=require('jsdom');const fs=require('fs');
const dom=new JSDOM(fs.readFileSync('/home/claude/goralot_v24.html','utf8'),
  {runScripts:'dangerously',pretendToBeVisual:true,url:'https://x.local/'});
const w=dom.window; w.alert=()=>{}; w.print=()=>{};
(async()=>{
  await new Promise(r=>setTimeout(r,2200));
  const D=w.document;
  D.getElementById('dt-date').value='2026-10-25';
  D.getElementById('dt-time').value='10:00';
  D.getElementById('m0').value='1100';
  D.getElementById('m1').value='0000';
  D.getElementById('m2').value='1010';
  D.getElementById('m3').value='0000';
  D.getElementById('qtext').value='האם אצליח בעסק';
  w.eval('buildMap()');
  const rc=D.getElementById('reportcontent').textContent;
  let f=0;
  const chk=(ok,m)=>{console.log((ok?'  OK ':'  !! ')+m);if(!ok)f++;};
  // בדוק קיום SCAN_CONVERGENCE_GROUPS
  const sg=w.eval('typeof SCAN_CONVERGENCE_GROUPS !== "undefined" ? Object.keys(SCAN_CONVERGENCE_GROUPS).length : -1');
  chk(sg===4, 'SCAN_CONVERGENCE_GROUPS: 4 קבוצות (' + sg + ')');
  // בדוק קיום הפונקציות
  chk(w.eval('typeof calcScanConvergence === "function"'), 'calcScanConvergence מוגדרת');
  chk(w.eval('typeof scanConvergenceHtml === "function"'), 'scanConvergenceHtml מוגדרת');
  chk(w.eval('typeof scanConvergenceText === "function"'), 'scanConvergenceText מוגדרת');
  chk(w.eval('typeof scanConvergenceAudit === "function"'), 'scanConvergenceAudit מוגדרת');
  // בדוק שהאודיט מחזיר תוצאה
  const audit=w.eval('(function(){ try{ var a=scanConvergenceAudit(); return JSON.stringify(a); }catch(e){return "ERR:"+e.message;} })()');
  chk(audit && !audit.startsWith('ERR'), 'scanConvergenceAudit רץ: ' + audit.substring(0,60));
  const auditObj=JSON.parse(audit||'{}');
  chk(auditObj.ok===true, 'scanConvergenceAudit.ok=true');
  chk(auditObj.conv && auditObj.conv.length===4, 'audit מחזיר 4 קבוצות (' + (auditObj.conv?auditObj.conv.length:0) + ')');
  // בדוק שה-HTML מכיל את מחרוזת ה-HTML של קבוצות ההתכנסות
  chk(rc.includes('קבוצות התכנסות') || rc.includes('דגלי אמינות'), 'הדוח כולל קבוצות התכנסות');
  // בדוק שכל קבוצה מחזירה דגל
  const conv=w.eval('(function(){ try{ var a=calcScanConvergence(["1100","0000","1010","0000","0000","0000","0000","0000","0000","0000","0000","0000","0000","0000","0000","0000"],2,"money"); return a.map(function(c){return c.key+":"+c.flag;}).join("|"); }catch(e){return "ERR:"+e.message;} })()');
  chk(conv && !conv.startsWith('ERR'), 'קבוצות מחזירות דגלים: ' + conv.substring(0,80));
  console.log('כשלים: ' + f);
  process.exit(f?1:0);
})();
