const {JSDOM}=require('jsdom');const fs=require('fs');
const dom=new JSDOM(fs.readFileSync('goralot_v24.html','utf8'),{runScripts:'dangerously',pretendToBeVisual:true,url:'https://x.local/'});
const w=dom.window; w.alert=()=>{};
setTimeout(async()=>{const d=w.document;
 d.getElementById('dt-date').value='2026-10-20'; d.getElementById('dt-time').value='13:00';
 d.getElementById('qtext').value='האם אצליח במסחר הזה';
 const figOf=n=>((n>>>3)&1)+''+((n>>>2)&1)+''+((n>>>1)&1)+''+(n&1);
 const found=[];
 for(let i=0;i<3000&&found.length<10;i++){
   const h=(i*2654435761)>>>0;
   const m=[figOf((h>>>12)&15),figOf((h>>>8)&15),figOf((h>>>4)&15),figOf(h&15)];
   if(m.some(x=>x==='0000')) continue;
   if(['1111','1011','0001'].includes(m[0])) continue; // עצירות דין בית א
   [0,1,2,3].forEach((j)=>{ d.getElementById('m'+j).value=m[j]; });
   w.eval('lastAll=null');
   try{ w.eval('buildMap()'); }catch(e){ continue; }
   if(w.eval('lastAll&&lastAll.length')!==16) continue;
   const bd=JSON.parse(w.eval('JSON.stringify((function(){var b=bookDirectRuling(lastAll,null);return b?{house:b.house,n:(b.rules||[]).length,qs:(b.rules||[]).map(function(r){return (r.q||"").slice(0,50);})}:null;})())'));
   if(bd&&bd.n>0) found.push({m, house:bd.house, n:bd.n, q0:bd.qs[0]});
   await new Promise(r=>setTimeout(r,30));
 }
 console.log(JSON.stringify(found,null,1));
 process.exit(0);
},3000);
