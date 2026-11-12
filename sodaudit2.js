// אודיט עמיד-OCR: קיפול זוגות האותיות שה-OCR של ספר הסודות מבלבל (ע/ק, ד/ר, ו/י)
const {JSDOM}=require('jsdom');const fs=require('fs');
const dom=new JSDOM(fs.readFileSync('/home/claude/goralot_v24.html','utf8'),
  {runScripts:'dangerously',pretendToBeVisual:true,url:'https://x.local/'});
const w=dom.window; w.alert=()=>{}; w.print=()=>{};
const fold=t=>String(t).replace(/[֑-ׇ]/g,'').replace(/[^א-ת0-9]/g,'')
  .replace(/[עק]/g,'ק').replace(/[דר]/g,'ר').replace(/[וי]/g,'ו');
(async()=>{
  await new Promise(r=>setTimeout(r,3000));
  const SRC=fold(fs.readFileSync('/home/claude/srcs/sefer_hasodot.txt','utf8'));
  const sim=(a,b)=>{const g=s=>{const m=new Map();for(let i=0;i<s.length-1;i++){const k=s.slice(i,i+2);m.set(k,(m.get(k)||0)+1);}return m;};
    const ga=g(a),gb=g(b);let I=0,na=0,nb=0;ga.forEach((v,k)=>{na+=v;if(gb.has(k))I+=Math.min(v,gb.get(k));});gb.forEach(v=>nb+=v);return 2*I/Math.max(1,na+nb);};
  const near=s2=>{let best=0;
    for(const alen of [12,8]){
      const anc=s2.slice(0,alen);let p=SRC.indexOf(anc),g=0;
      while(p>=0&&best<0.93&&g++<120){best=Math.max(best,sim(s2,SRC.slice(Math.max(0,p-6),p+Math.round(s2.length*1.2))));p=SRC.indexOf(anc,p+1);}
      if(best>=0.93)break;
    }
    return best;};
  function audit(name,items){
    let tot=0,ok=0,miss=[];
    items.forEach(([id,txt])=>{
      String(txt).replace(/\[[^\]]*\]/g,' ').split(/[,.:;!?]/).forEach(x=>{
        const s2=fold(x); if(s2.length<=10) return;
        tot++;
        if(SRC.indexOf(s2)>=0||near(s2)>=0.88){ok++;return;}
        miss.push(id+': '+String(x).trim().slice(0,50)+' ['+near(s2).toFixed(2)+']');
      });
    });
    console.log(`== ${name}: ${tot} משפטים, עברו ${ok}, חריגים ${miss.length}`);
    miss.slice(0,15).forEach(m=>console.log('   !! '+m));
    if(miss.length>15) console.log('   ... ועוד '+(miss.length-15));
  }
  const J=JSON.parse(w.eval('JSON.stringify(JAFAR_ANSWERS)'));
  audit('ג׳עפר אלצדיק (64)',Object.keys(J).map(k=>[k,J[k]]));
  const Z=JSON.parse(w.eval('JSON.stringify(ZINATI_FIGS)'));
  audit('זינאתי',Object.keys(Z).map(k=>[k,typeof Z[k]==='string'?Z[k]:Object.values(Z[k]).join('. ')]));
  process.exit(0);
})().catch(e=>{console.error('FATAL',e);process.exit(1);});
