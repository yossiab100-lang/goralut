// שכבה 138: פסק הספר "ישיר" רק כשנושא הפסק הוא השאלה; פסקי הבית בנושאים אחרים נמסרים כידע (הכרעת המשתמש 19.10, שאלה 8, אפשרות 1)
const {JSDOM}=require('jsdom');const fs=require('fs');
const dom=new JSDOM(fs.readFileSync('/home/claude/goralot_v24.html','utf8'),{runScripts:'dangerously',pretendToBeVisual:true,url:'https://x.local/'});
const w=dom.window;w.alert=()=>{};w.print=()=>{};const D=w.document;
(async()=>{ await new Promise(r=>setTimeout(r,2700));
 let f=0; const chk=(ok,m)=>{ console.log((ok?'  ✓ ':'  ✗ ')+m); if(!ok) f++; };
 const q=e=>w.eval(e);
 const A=q('bookDirectRulingAudit()'); chk(A.ok,'אודיט: '+A.verdict);
 D.getElementById('dt-date').value='2026-10-20'; D.getElementById('dt-time').value='13:00';
 ['m0','m1','m2','m3'].forEach((id,i)=>{D.getElementById(id).value=['1100','0110','1001','0011'][i];});
 D.getElementById('qtext').value='האם הפגישה עם רחמים ביום שלישי תצליח'; q('buildMap()');
 const rc=D.getElementById('reportcontent');
 const bt=(rc.querySelector('.bookdirect-box')||{}).textContent||'';
 chk(/בנושאים אחרים/.test(bt)&&!/קודם לפסיקת המערכת/.test(bt)&&/הפסק הוא פסיקת המערכת/.test(bt),'שאלת פגישה, בית ז׳: פסקי 437 על אשה אינם ישירים; הפסק הוא פסיקת המערכת');
 D.getElementById('qtext').value='האם האשה שאני מכיר בתולה'; q('buildMap()');
 const bt2=(rc.querySelector('.bookdirect-box')||{}).textContent||'';
 chk(/קודם לפסיקת המערכת/.test(bt2)||/פסק הספר הישיר/.test(bt2),'שאלה על אשה: הפסק ישיר וקודם: '+bt2.slice(0,80));
 // הפרומפט נושא את אותו דין
 let cap=''; w.fetch=async(u,o)=>{ try{ cap=JSON.parse(o.body).messages[0].content; }catch(e){} return {ok:true,json:async()=>({content:[{text:'x'}]})}; };
 D.getElementById('qtext').value='האם הפגישה עם רחמים ביום שלישי תצליח'; q('buildMap()'); await q('askAIInterpretation()'); await new Promise(r=>setTimeout(r,300));
 chk(/בנושאים אחרים/.test(cap),'הפרומפט: פסקי הבית בנושאים אחרים נמסרים כידע');
 console.log('כשלים: '+f); process.exit(f?1:0);
})();
