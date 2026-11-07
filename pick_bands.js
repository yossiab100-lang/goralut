// עזר שכבה 293 (חד-פעמי): מאתר מפות דטרמיניסטיות אחת לכל רצועת פסק (75/58/42/25),
// ומדפיס את הקפאתן ל-t293. רץ רק כשאין סוללה פעילה.
const {JSDOM}=require('jsdom');const fs=require('fs');
const dom=new JSDOM(fs.readFileSync('/home/claude/goralot_v24.html','utf8'),
  {runScripts:'dangerously',pretendToBeVisual:true,url:'https://x.local/'});
const w=dom.window; w.alert=()=>{}; w.print=()=>{};
(async()=>{
  await new Promise(r=>setTimeout(r,3000));
  const out=w.eval(`(function(){
    var F=Object.keys(FIGMAP);
    function mkAll(m){
      var sons=[0,1,2,3].map(function(r){return m.map(function(x){return x[r];}).join('');});
      var all=m.concat(sons);
      all.push(combine(all[0],all[1]),combine(all[2],all[3]),combine(all[4],all[5]),combine(all[6],all[7]));
      all.push(combine(all[8],all[9]),combine(all[10],all[11]));
      all.push(combine(all[12],all[13]));
      all.push(combine(all[14],all[0]));
      return all;
    }
    function band(s){ return s>=75?'b75':s>=58?'b58':s>=42?'b42':s>=25?'b25':'b0'; }
    var bands={}, borders={}, tries=0;
    for(var a=0;a<16;a++)for(var b=0;b<16;b++)for(var c=0;c<16;c++)for(var d=0;d<16;d++){
      tries++;
      var ms=[F[a],F[b],F[c],F[d]];
      var v; try{ v=calcMasterVerdict(mkAll(ms),'general'); }catch(e){ return JSON.stringify({err:String(e&&e.message)}); }
      var k=band(v.score);
      if(!bands[k]) bands[k]={m:ms, score:v.score, verdict:v.verdict, kpi:v.kpi};
      // גם מפות צמודות-סף (הכי רגישות למוטציית סף)
      [75,58,42,25].forEach(function(th){
        var d2=v.score-th;
        if(d2>=0&&d2<1&&!borders['t'+th]) borders['t'+th]={m:ms,score:v.score,verdict:v.verdict};
      });
      if(Object.keys(bands).length===5&&Object.keys(borders).length===4) break;
    }
    return JSON.stringify({bands:bands,borders:borders,tries:tries});
  })()`);
  console.log(out);
  const cs=w.eval(`(function(){
    var s=JSON.stringify(FIG_SCORE), h=0;
    for(var i=0;i<s.length;i++){ h=((h<<5)-h+s.charCodeAt(i))|0; }
    return h+'|'+s.length;
  })()`);
  console.log('FIG_SCORE_CHECKSUM='+cs);
  process.exit(0);
})().catch(e=>{console.error('FATAL',e);process.exit(1);});
