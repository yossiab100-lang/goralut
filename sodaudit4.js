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
  const best=s2=>{const ga=g(s2);const L=Math.round(s2.length*1.35);let b=0;
    for(let p=0;p<SRC.length-20;p+=Math.max(20,Math.round(s2.length/4))){
      const v=sim(ga,SRC.slice(p,p+L)); if(v>b)b=v;} return b;};
  // שם המשתנה מהקובץ
  const names=['LB_NETIVOT','NETIVOT32','LAMED_BET','NTV32','LB32X'];
  let arr=null,nm='';
  for(const n of names){try{const v=w.eval('typeof '+n+'!=="undefined"?JSON.stringify('+n+'):"x"');if(v!=='x'){arr=JSON.parse(v);nm=n;break;}}catch(e){}}
  if(!arr){ // חפש לפי התוכן: המערך שמכיל נמרוד
    nm=w.eval(`(function(){for(const k of Object.getOwnPropertyNames(window)){try{const v=window[k];if(Array.isArray(v)&&v.length>=30&&v.length<=34&&JSON.stringify(v).indexOf('נמרוד')>=0)return k;}catch(e){}}return ''})()`);
    if(nm) arr=JSON.parse(w.eval('JSON.stringify('+nm+')'));
  }
  if(!arr){console.log('לא נמצא מערך ל"ב נתיבות');process.exit(1);}
  console.log('מערך:',nm,'אורך:',arr.length);
  const sc=[];
  arr.forEach(r=>{const s2=fold(r.t||'');if(s2.length<15)return;sc.push([r.n,best(s2)]);});
  sc.sort((a,b)=>a[1]-b[1]);
  console.log('הנמוכים:'); sc.slice(0,6).forEach(([k,v])=>console.log('  ',k,v.toFixed(3)));
  console.log('>=0.70:',sc.filter(x=>x[1]>=0.70).length,'מתוך',sc.length);
  process.exit(0);
})().catch(e=>{console.error('FATAL',e);process.exit(1);});
