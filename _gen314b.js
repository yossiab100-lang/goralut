const {JSDOM}=require('jsdom');const fs=require('fs');
const dom=new JSDOM(fs.readFileSync('goralot_v24.html','utf8'),{runScripts:'dangerously',pretendToBeVisual:true,url:'https://x.local/'});
const w=dom.window; w.alert=()=>{};
setTimeout(async()=>{const d=w.document;
 d.getElementById('dt-date').value='2026-10-20'; d.getElementById('dt-time').value='13:00';
 d.getElementById('qtext').value='האם אצליח במסחר הזה';
 const FIGB=JSON.parse(w.eval('JSON.stringify(FIGS.map(function(x){return x.b;}))'));
 const out=[];
 for(const f2 of FIGB){
   const m=['1100', f2, '0110', '1001'];
   if(['1111','1011','0001'].includes(m[0])) continue;
   [0,1,2,3].forEach(j=>{ d.getElementById('m'+j).value=m[j]; });
   w.eval('lastAll=null');
   try{ w.eval('buildMap()'); }catch(e){ continue; }
   if(w.eval('lastAll&&lastAll.length')!==16) continue;
   const bd=JSON.parse(w.eval('JSON.stringify((function(){var b=bookDirectRuling(lastAll,null);return b?{house:b.house,n:(b.rules||[]).length,q0:((b.rules||[])[0]||{}).q||"",pg0:((b.rules||[])[0]||{}).pg||null}:null;})())'));
   console.log(JSON.stringify({m2:f2, house:bd&&bd.house, n:bd?bd.n:0, pg:bd&&bd.pg0, q0:(bd&&bd.q0||'').slice(0,50)}));
   if(bd&&bd.n>0) out.push(f2);
   await new Promise(r=>setTimeout(r,60));
 }
 console.log('WITH_PSAK='+JSON.stringify(out));
 process.exit(0);
},3000);
