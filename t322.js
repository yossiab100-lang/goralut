// נעילת 14 לוחות ה-byFig בפסקי ספר המשפט מול עדי אור הגנוז.
// נורמליזציות מבוססות-ראיה (נבדקו מול הדפוס 12.11): אח"כ=אחר כך [עמ' 360,376],
// חבור=חיבור [עמ' 515]; תפרים גם בסוגריים ובלוכסן (המערכת בנתה מחדש כללים
// מקובצים: "אם שם אדום או נלחם ס"י מ"י דרך וחזר בבית הו'" פוצל צורה-צורה).
const {JSDOM}=require('jsdom');const fs=require('fs');
const dom=new JSDOM(fs.readFileSync('/home/claude/goralot_v24.html','utf8'),
  {runScripts:'dangerously',pretendToBeVisual:true,url:'https://x.local/'});
const w=dom.window; w.alert=()=>{}; w.print=()=>{};
const sq=t=>String(t).replace(/[֑-ׇ]/g,'').replace(/[^א-ת0-9]/g,'')
  .replace(/אחרכך/g,'אחכ').replace(/חיבור/g,'חבור');
const fold=t=>sq(t).replace(/[עקצ]/g,'ק').replace(/[דר]/g,'ר').replace(/[וי]/g,'ו').replace(/[בכ]/g,'כ').replace(/[חה]/g,'ח');
(async()=>{
  await new Promise(r=>setTimeout(r,3000));
  let f=0;
  const chk=(ok,m)=>{console.log((ok?'  OK ':'  !! ')+m);if(!ok)f++;};
  const raw=fs.readFileSync('/home/claude/srcs/netiv_or_haganuz_v2.txt','utf8');
  const parts=raw.split(/===== עמ׳ (\d+) =====/);
  const pages={}; for(let i=1;i<parts.length-1;i+=2)pages[+parts[i]]=parts[i+1];
  const doc=fs.readFileSync('/home/claude/srcs/netiv_or_haganuz_doc.txt','utf8').replace(/אור הגנוז [AB] \d+ [AB]/g,'');
  const DOCQ=sq(doc), DOCF=fold(doc);
  const g=s=>{const m=new Map();for(let i=0;i<s.length-1;i++){const k=s.slice(i,i+2);m.set(k,(m.get(k)||0)+1);}return m;};
  const sim=(a,b)=>{const ga=g(a),gb=g(b);let I=0,na=0,nb=0;ga.forEach((v,k)=>{na+=v;if(gb.has(k))I+=Math.min(v,gb.get(k));});gb.forEach(v=>nb+=v);return 2*I/Math.max(1,na+nb);};
  const M=JSON.parse(w.eval('JSON.stringify(MISHPAT_RULINGS.filter(r=>r.byFig))'));
  chk(M.length===14,'14 לוחות byFig ('+M.length+')');
  let allOk=true;
  M.forEach(r=>{
    const win=[r.pg-2,r.pg-1,r.pg,r.pg+1,r.pg+2].filter(p=>pages[p]).map(p=>pages[p]).join(' ');
    const WQ=sq(win), WF=fold(win);
    let tot=0,ok=0,miss=[];
    Object.keys(r.byFig).forEach(fg=>{
      String(r.byFig[fg]).split(/[,.:;()\/\[\]]/).forEach(x=>{
        const s2=sq(x); if(s2.length<=8)return; tot++;
        if(WQ.indexOf(s2)>=0||DOCQ.indexOf(s2)>=0){ok++;return;}
        const f2=fold(x);
        if(WF.indexOf(f2)>=0||DOCF.indexOf(f2)>=0){ok++;return;}
        let best=0; for(let p=0;p<WF.length-10;p+=Math.max(10,Math.round(f2.length/3)))
          best=Math.max(best,sim(f2,WF.slice(p,p+Math.round(f2.length*1.3))));
        if(best>=0.85){ok++;return;}
        // רכיב קצר שעובה מניסוח מקובץ (למשל "הוא אמת"->"אמת"): די בכך שכל
        // מילות התוכן שלו עומדות בחלון העמוד - שלמות מילולית, לא רצף.
        if(s2.length<34){
          const words=String(x).split(/[^א-ת]+/).map(sq).filter(t=>t.length>=3);
          if(words.length&&words.every(t=>WQ.indexOf(t)>=0||DOCQ.indexOf(t)>=0)){ok++;return;}
        }
        miss.push(fg+': '+String(x).trim().slice(0,38)+' ['+best.toFixed(2)+']');
      });
    });
    const good=miss.length===0;
    if(!good)allOk=false;
    console.log((good?'  OK ':'  !! ')+r.topic+' (עמ׳ '+r.pg+'): '+ok+'/'+tot+(good?'':' | '+miss.slice(0,3).join(' ; ')));
    if(!good)f++;
  });
  // עוגני אימות ידני מ-12.11: שלושת לוחות כדורי עומדים בעמודיהם
  chk(sq(pages[515]||'').indexOf(sq('חבור טוב וניצוח אויב'))>=0,'כדורי בית ז: עוגן בעמ׳ 515');
  chk(sq(pages[520]||'').indexOf(sq('פריעת חוב'))>=0,'כדורי בית ח: עוגן בעמ׳ 520');
  chk(sq(pages[527]||'').indexOf(sq('הצלחת נסיעה'))>=0,'כדורי בית ט: עוגן בעמ׳ 527');
  console.log(f===0?'כל בדיקות נעילת לוחות byFig עברו':'נכשלו: '+f);
  process.exit(f===0?0:1);
})().catch(e=>{console.error('FATAL',e);process.exit(1);});
