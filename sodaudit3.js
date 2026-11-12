// דמיון ברמת תשובה שלמה (רעש OCR מתמצע) - חלון מיטבי בארכיון
const {JSDOM}=require('jsdom');const fs=require('fs');
const dom=new JSDOM(fs.readFileSync('/home/claude/goralot_v24.html','utf8'),
  {runScripts:'dangerously',pretendToBeVisual:true,url:'https://x.local/'});
const w=dom.window; w.alert=()=>{}; w.print=()=>{};
const fold=t=>String(t).replace(/[֑-ׇ]/g,'').replace(/[^א-ת]/g,'')
  .replace(/[עקצ]/g,'ק').replace(/[דר]/g,'ר').replace(/[וי]/g,'ו').replace(/[בכ]/g,'כ').replace(/[חה]/g,'ח');
(async()=>{
  await new Promise(r=>setTimeout(r,3000));
  const SRC=fold(fs.readFileSync('/home/claude/srcs/sefer_hasodot.txt','utf8'));
  const g=s=>{const m=new Map();for(let i=0;i<s.length-2;i++){const k=s.slice(i,i+3);m.set(k,(m.get(k)||0)+1);}return m;};
  const sim=(ga,b)=>{const gb=g(b);let I=0,na=0,nb=0;ga.forEach((v,k)=>{na+=v;if(gb.has(k))I+=Math.min(v,gb.get(k));});gb.forEach(v=>nb+=v);return 2*I/Math.max(1,na+nb);};
  // חלון מיטבי: החלקה בצעדים של רבע אורך
  const best=s2=>{const ga=g(s2);const L=Math.round(s2.length*1.35);let b=0;
    for(let p=0;p<SRC.length-20;p+=Math.max(20,Math.round(s2.length/4))){
      const v=sim(ga,SRC.slice(p,p+L)); if(v>b)b=v; }
    return b;};
  const J=JSON.parse(w.eval('JSON.stringify(JAFAR_ANSWERS)'));
  const scores=[];
  Object.keys(J).forEach(k=>{const s2=fold(J[k]); if(s2.length<15)return; scores.push([k,best(s2)]);});
  scores.sort((a,b)=>a[1]-b[1]);
  console.log('ג׳עפר - עשרת הנמוכים:'); scores.slice(0,10).forEach(([k,v])=>console.log('  ',k,v.toFixed(3)));
  const over=t=>scores.filter(x=>x[1]>=t).length;
  console.log('ג׳עפר: >=0.70:',over(0.70),'>=0.60:',over(0.60),'>=0.50:',over(0.50),'מתוך',scores.length);
  const Z=JSON.parse(w.eval('JSON.stringify(ZINATI_FIGS)'));
  const zs=[];
  Object.keys(Z).forEach(k=>{const s2=fold(Z[k].m); if(s2.length<15)return; zs.push([k,best(s2)]);});
  zs.sort((a,b)=>a[1]-b[1]);
  console.log('זינאתי - הנמוכים:'); zs.slice(0,6).forEach(([k,v])=>console.log('  ',k,v.toFixed(3)));
  console.log('זינאתי: >=0.70:',zs.filter(x=>x[1]>=0.70).length,'מתוך',zs.length);
  process.exit(0);
})().catch(e=>{console.error('FATAL',e);process.exit(1);});
