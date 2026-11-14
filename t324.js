// נעילת גורלות ילקוט הגורלות מול הדפוס (srcs/yalkut_goralot_ocr.txt):
// דניאל (16), עין שזפתהו לרס"ג (35), החולה לאריסטו (12) - רצף LCS מילים.
const {JSDOM}=require('jsdom');const fs=require('fs');
const dom=new JSDOM(fs.readFileSync('/home/claude/goralot_v24.html','utf8'),
  {runScripts:'dangerously',pretendToBeVisual:true,url:'https://x.local/'});
const w=dom.window; w.alert=()=>{}; w.print=()=>{};
const sq=t=>String(t).replace(/[֑-ׇ]/g,'').replace(/[^א-ת]/g,'');
const fold=t=>sq(t).replace(/[עקצ]/g,'ק').replace(/[דר]/g,'ר').replace(/[וי]/g,'ו')
  .replace(/[בכ]/g,'כ').replace(/[חהת]/g,'ח').replace(/[גנ]/g,'נ').replace(/[סש]/g,'ס');
(async()=>{
  await new Promise(r=>setTimeout(r,3000));
  let f=0;
  const chk=(ok,m)=>{console.log((ok?'  OK ':'  !! ')+m);if(!ok)f++;};
  const RAW=fs.readFileSync('/home/claude/srcs/yalkut_goralot_ocr.txt','utf8').replace(/===== עמ׳ \d+ =====/g,' ');
  const wordsOf=t=>String(t).split(/[^א-ת]+/).map(fold).filter(x=>x.length>=2);
  const RW=wordsOf(RAW);
  chk(RW.length>4000,'מילות הדפוס: '+RW.length);
  function lcsW(A,B){const n=A.length,m=B.length;let prev=new Array(m+1).fill(0);
    for(let i=1;i<=n;i++){const cur=new Array(m+1).fill(0);
      for(let j=1;j<=m;j++)cur[j]=A[i-1]===B[j-1]?prev[j-1]+1:Math.max(prev[j],cur[j-1]);prev=cur;}return prev[m];}
  function bestOrder(txt,skipAnchors){
    const A=wordsOf(txt); if(A.length<4)return 1;
    let best=0;
    const anchorIdx=[0,1,2,3].filter(i=>i<A.length);
    for(let i=0;i<RW.length;i++){
      if(anchorIdx.some(ai=>RW[i]===A[ai])){
        const v=lcsW(A,RW.slice(Math.max(0,i-4),i+A.length+25))/A.length;
        if(v>best)best=v; if(best>0.92)break;
      }
    }
    return best;
  }
  function lock(name,items,thr){
    let low=[];
    items.forEach(([k,t])=>{
      if(!t||sq(t).length<20)return;
      const v=bestOrder(t);
      if(v<thr)low.push(k+':'+v.toFixed(2));
    });
    chk(low.length===0,name+' ברצף הדפוס (רף '+thr+')'+(low.length?' - '+low.slice(0,4).join(' ; '):''));
  }
  const D=JSON.parse(w.eval('JSON.stringify(DANIEL_LOTS)'));
  chk(D.filter(Boolean).length===16,'דניאל: 16 מזלות');
  lock('דניאל',D.map((v,i)=>[i,v?(typeof v==='string'?v:Object.values(v).filter(x=>typeof x==='string').join(' ')):null]),0.55);
  const A=JSON.parse(w.eval('JSON.stringify(AYIN_LOTS)'));
  chk(A.length===35,'עין שזפתהו: 35 צירופים');
  lock('עין שזפתהו',A.map(r=>[r.k,r.txt]),0.80);
  const R=JSON.parse(w.eval('JSON.stringify(ARISTO12)'));
  chk(R.length===12,'אריסטו: 12 מזלות');
  lock('אריסטו',R.map((v,i)=>[i+1,v]),0.55);
  // לשון הנוסחה של אריסטו כדפוס - הראיה לשאלה 34(א)
  const SQ=sq(RAW);
  chk(SQ.indexOf(sq('ושם אמו ויום שנפל למשכב'))>=0,'נוסחת אריסטו בדפוס: "ושם אמו ויום שנפל למשכב"');
  console.log(f===0?'כל בדיקות נעילת גורלות הילקוט עברו':'נכשלו: '+f);
  process.exit(f===0?0:1);
})().catch(e=>{console.error('FATAL',e);process.exit(1);});
