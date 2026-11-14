// אודיט קריאה-בלבד: מבני ילקוט הגורלות מול ה-OCR הטרי (עד מכני)
const {JSDOM}=require('jsdom');const fs=require('fs');
const dom=new JSDOM(fs.readFileSync('/home/claude/goralot_v24.html','utf8'),
  {runScripts:'dangerously',pretendToBeVisual:true,url:'https://x.local/'});
const w=dom.window; w.alert=()=>{}; w.print=()=>{};
const sq=t=>String(t).replace(/[֑-ׇ]/g,'').replace(/[^א-ת0-9]/g,'');
const fold=t=>sq(t).replace(/[עקצ]/g,'ק').replace(/[דר]/g,'ר').replace(/[וי]/g,'ו').replace(/[בכ]/g,'כ').replace(/[חה]/g,'ח');
(async()=>{
  await new Promise(r=>setTimeout(r,3000));
  const raw=fs.readFileSync('/home/claude/srcs/yalkut_goralot_ocr.txt','utf8').replace(/===== עמ׳ \d+ =====/g,'');
  const SQ=sq(raw), SF=fold(raw);
  const g=s=>{const m=new Map();for(let i=0;i<s.length-2;i++){const k=s.slice(i,i+3);m.set(k,(m.get(k)||0)+1);}return m;};
  const sim=(a,b)=>{const ga=g(a),gb=g(b);let I=0,na=0,nb=0;ga.forEach((v,k)=>{na+=v;if(gb.has(k))I+=Math.min(v,gb.get(k));});gb.forEach(v=>nb+=v);return 2*I/Math.max(1,na+nb);};
  const best=s2=>{const ga=g(s2);const L=Math.round(s2.length*1.35);let b=0;
    for(let p=0;p<SF.length-20;p+=Math.max(15,Math.round(s2.length/4))){
      const v=sim(s2,SF.slice(p,p+L)); if(v>b)b=v;} return b;};
  function audit(name,items){
    const sc=[];
    items.forEach(([id,txt])=>{
      const f2=fold(String(txt).replace(/\[[^\]]*\]/g,' '));
      if(f2.length<12)return;
      if(SQ.indexOf(sq(txt))>=0){sc.push([id,1]);return;}
      sc.push([id,best(f2)]);
    });
    sc.sort((a,b)=>a[1]-b[1]);
    const lo=sc.filter(x=>x[1]<0.60);
    console.log(`== ${name}: ${sc.length} רשומות | <0.60: ${lo.length} | מינ' ${sc.length?sc[0][1].toFixed(2):'-'}`);
    sc.slice(0,5).forEach(([k,v])=>console.log('   ',String(k).slice(0,30),v.toFixed(3)));
  }
  const E=n=>{try{return JSON.parse(w.eval('JSON.stringify('+n+')'));}catch(e){return null;}}
  const MAS=E('MASAOT'); if(MAS) audit('מסעות',(Array.isArray(MAS)?MAS:Object.entries(MAS).map(([k,v])=>({k,v}))).map((r,i)=>[r.name||r.k||i+1,(r.txt||r.t||r.v||JSON.stringify(r)).slice(0,600)]));
  const DAN=E('DANIEL_LOTS'); if(DAN) audit('דניאל',Object.entries(DAN).map(([k,v])=>[k,typeof v==='string'?v:JSON.stringify(v)]));
  const AY=E('AYIN_LOTS'); if(AY) audit('עין שזפתהו (סעדיה)',Object.entries(AY).map(([k,v])=>[k,typeof v==='string'?v:JSON.stringify(v)]));
  const AR=E('ARISTO12'); if(AR) audit('חולה לאריסטו',(Array.isArray(AR)?AR.map((v,i)=>[i+1,typeof v==='string'?v:JSON.stringify(v)]):Object.entries(AR)));
  const MA=E('MEUBERET_A'), MB=E('MEUBERET_B');
  if(MA) audit('מעוברת A',(Array.isArray(MA)?MA.map((v,i)=>[i+1,typeof v==='string'?v:JSON.stringify(v)]):Object.entries(MA).map(([k,v])=>[k,JSON.stringify(v)])));
  if(MB) audit('מעוברת B',(Array.isArray(MB)?MB.map((v,i)=>[i+1,typeof v==='string'?v:JSON.stringify(v)]):Object.entries(MB).map(([k,v])=>[k,JSON.stringify(v)])));
  const AK=E('AKARA_SIX'); if(AK) audit('עקרה',(Array.isArray(AK)?AK.map((v,i)=>[i+1,typeof v==='string'?v:JSON.stringify(v)]):Object.entries(AK).map(([k,v])=>[k,JSON.stringify(v)])));
  process.exit(0);
})().catch(e=>{console.error('FATAL',e);process.exit(1);});
