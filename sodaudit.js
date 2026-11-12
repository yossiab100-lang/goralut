// אודיט קריאה-בלבד: רשומות גורלות ספר הסודות מול חילוץ הדפוס
const {JSDOM}=require('jsdom');const fs=require('fs');
const dom=new JSDOM(fs.readFileSync('/home/claude/goralot_v24.html','utf8'),
  {runScripts:'dangerously',pretendToBeVisual:true,url:'https://x.local/'});
const w=dom.window; w.alert=()=>{}; w.print=()=>{};
const sq=t=>String(t).replace(/[֑-ׇ]/g,'').replace(/[^א-ת0-9]/g,'');
(async()=>{
  await new Promise(r=>setTimeout(r,3000));
  const SRC=sq(fs.readFileSync('/home/claude/srcs/sefer_hasodot.txt','utf8'));
  console.log('ארכיון ספר הסודות:',SRC.length,'תווים דחוסים');
  const sim=(a,b)=>{const g=s=>{const m=new Map();for(let i=0;i<s.length-1;i++){const k=s.slice(i,i+2);m.set(k,(m.get(k)||0)+1);}return m;};
    const ga=g(a),gb=g(b);let I=0,na=0,nb=0;ga.forEach((v,k)=>{na+=v;if(gb.has(k))I+=Math.min(v,gb.get(k));});gb.forEach(v=>nb+=v);return 2*I/Math.max(1,na+nb);};
  const near=s2=>{const anc=s2.slice(0,12);let best=0,p=SRC.indexOf(anc),g=0;
    while(p>=0&&best<0.95&&g++<80){best=Math.max(best,sim(s2,SRC.slice(p,p+Math.round(s2.length*1.15))));p=SRC.indexOf(anc,p+1);}return best;};
  function audit(name,items){
    let tot=0,exact=0,nearv=0,miss=[];
    items.forEach(([id,txt])=>{
      String(txt).replace(/\[[^\]]*\]/g,' ').split(/[,.:;!?]/).forEach(x=>{
        const s2=sq(x); if(s2.length<=10) return;
        tot++;
        if(SRC.indexOf(s2)>=0){exact++;return;}
        const nv=near(s2);
        if(nv>=0.90){nearv++;return;}
        miss.push(id+': '+String(x).trim().slice(0,45)+' ['+nv.toFixed(2)+']');
      });
    });
    console.log(`\n== ${name}: ${tot} משפטים, מדויק ${exact}, קרוב ${nearv}, חריגים ${miss.length}`);
    miss.slice(0,12).forEach(m=>console.log('   !! '+m));
    if(miss.length>12) console.log('   ... ועוד '+(miss.length-12));
  }
  // ג'עפר - 64 תשובות
  const J=JSON.parse(w.eval('JSON.stringify(JAFAR_ANSWERS)'));
  audit('ג׳עפר אלצדיק (64)',Object.keys(J).map(k=>[k,J[k]]));
  // ל"ב נתיבות
  const B=JSON.parse(w.eval('JSON.stringify(typeof B32!=="undefined"?B32:[])'));
  audit('ל״ב נתיבות',B.map((r,i)=>[i+1,typeof r==='string'?r:JSON.stringify(Object.values(r))]));
  // זינאתי - ט"ז צורות
  const Z=JSON.parse(w.eval('JSON.stringify(typeof ZINATI_FIGS!=="undefined"?ZINATI_FIGS:[])'));
  const zi=Array.isArray(Z)?Z.map((r,i)=>[i+1,typeof r==='string'?r:Object.values(r).join('. ')]):Object.keys(Z).map(k=>[k,typeof Z[k]==='string'?Z[k]:Object.values(Z[k]).join('. ')]);
  audit('זינאתי (ט״ז צורות)',zi);
  // SOD571 עשיריות
  const S=JSON.parse(w.eval('JSON.stringify(SOD571)'));
  const si=Array.isArray(S)?S.map((r,i)=>[i+1,typeof r==='string'?r:JSON.stringify(Object.values(r))]):Object.keys(S).map(k=>[k,JSON.stringify(S[k])]);
  audit('עשיריות נוסח הסודות (SOD571)',si);
  process.exit(0);
})().catch(e=>{console.error('FATAL',e);process.exit(1);});
