const {JSDOM}=require('jsdom');const fs=require('fs');
const dom=new JSDOM(fs.readFileSync('goralot_v24.html','utf8'),{runScripts:'dangerously',pretendToBeVisual:true,url:'https://x.local/'});
const w=dom.window; w.alert=()=>{};
setTimeout(async()=>{const d=w.document;
 d.getElementById('dt-date').value='2026-10-20'; d.getElementById('dt-time').value='13:00';
 d.getElementById('qtext').value='האם אצליח במסחר הזה';
 const FIGB=JSON.parse(w.eval('JSON.stringify(FIGS.map(function(x){return x.b;}))'));
 for(const f2 of FIGB){
   const m=['1100', f2, '0110', '1001'];
   [0,1,2,3].forEach(j=>{ d.getElementById('m'+j).value=m[j]; });
   w.eval('lastAll=null');
   try{ w.eval('buildMap()'); }catch(e){ continue; }
   if(w.eval('lastAll&&lastAll.length')!==16) continue;
   const bd=JSON.parse(w.eval('JSON.stringify((function(){var b=bookDirectRuling(lastAll,null);return b?{qh:b.qh,rows:(b.rows||[]).length,direct:(b.direct?b.direct.length:(b.rows&&b.rows.filter(function(r){return r.direct;}).length)||0),t:String(b.txt||"").slice(0,60)}:null;})())'));
   console.log(f2, JSON.stringify(bd));
   await new Promise(r=>setTimeout(r,60));
 }
 process.exit(0);
},3000);
