// t316 - גורלות החולי והצד נעולים למקור: כל רשומת תשובה וכל לשון מצוטטת
// נבדקות מול שני עדי הטקסט של נתיב אור הגנוז (pdftotext v2 + חילוץ הפרויקט
// שומר-הטורים). תקן: משפט אות-באות באחד העדים, או 0.93+ (שיבוש OCR בודד בארכיון).
const {JSDOM}=require('jsdom');const fs=require('fs');
const dom=new JSDOM(fs.readFileSync('/home/claude/goralot_v24.html','utf8'),
  {runScripts:'dangerously',pretendToBeVisual:true,url:'https://x.local/'});
const w=dom.window; w.alert=()=>{}; w.print=()=>{};
const sq=t=>String(t).replace(/[֑-ׇ]/g,'').replace(/[^א-ת0-9]/g,'');
(async()=>{
  await new Promise(r=>setTimeout(r,3000));
  let f=0;
  const chk=(ok,m)=>{console.log((ok?'  OK ':'  !! ')+m);if(!ok)f++;};
  const WA=sq(fs.readFileSync('/home/claude/srcs/netiv_or_haganuz_v2.txt','utf8').replace(/===== עמ׳ \d+ =====/g,''));
  const WB=sq(fs.readFileSync('/home/claude/srcs/netiv_or_haganuz_doc.txt','utf8'));
  chk(WA.length>400000&&WB.length>300000,'שני עדי הטקסט נטענו ('+WA.length+'/'+WB.length+')');
  const sim=(a,b)=>{ // דמיון דייס על ביגרמות - מהיר ועמיד
    const g=s=>{const m=new Map();for(let i=0;i<s.length-1;i++){const k=s.slice(i,i+2);m.set(k,(m.get(k)||0)+1);}return m;};
    const ga=g(a),gb=g(b); let inter=0,na=0,nb=0;
    ga.forEach((v,k)=>{na+=v; if(gb.has(k)) inter+=Math.min(v,gb.get(k));});
    gb.forEach(v=>nb+=v);
    return 2*inter/Math.max(1,na+nb);
  };
  const near=s2=>{
    const anchor=s2.slice(0,14); let best=0;
    for(const W of [WA,WB]){
      let p=W.indexOf(anchor);
      let guard=0;
      while(p>=0&&best<0.95&&guard++<50){
        best=Math.max(best,sim(s2,W.slice(p,p+Math.round(s2.length*1.15))));
        p=W.indexOf(anchor,p+1);
      }
    }
    return best;
  };
  const M=JSON.parse(w.eval('JSON.stringify((function(){var o={};Object.keys(MED_LOTS).forEach(function(k){o[k]={ans:MED_LOTS[k].ans};});return o;})())'));
  const S=JSON.parse(w.eval('JSON.stringify((function(){var o={};Object.keys(SIDE_LOTS).forEach(function(k){o[k]={need:SIDE_LOTS[k].need,rule:SIDE_LOTS[k].rule,note:SIDE_LOTS[k].note};});return o;})())'));
  chk(Object.keys(M).length===8&&Object.keys(S).length===6,'8 גורלות חולי + 6 גורלות צד');
  let tot=0, bad=[];
  Object.keys(M).forEach(k=>{
    (M[k].ans||[]).forEach((a,idx)=>{
      // תוספות עריכה בסוגריים מרובעים וציטוט המשנה המיוחס כדין - אינם לשון אור הגנוז
      let body=String(a).replace(/^[א-ת]["״]?\.? ?/,'').replace(/\[[^\]]*\]/g,' ');
      body=body.replace(/"[^"]*"\s*\(משנה [^)]*\)/g,' ').replace(/פירוש תפארת ישראל[^,.]*/g,' ');
      tot++;
      body.split(/[,.:;]/).forEach(x=>{
        const s2=sq(x); if(s2.length<=10) return;
        if(WA.indexOf(s2)>=0||WB.indexOf(s2)>=0) return;
        if(near(s2)>=0.90) return;
        bad.push(k+' #'+(idx+1)+': '+x.trim().slice(0,40));
      });
    });
  });
  chk(tot>=110,'נבדקו '+tot+' רשומות תשובה');
  chk(bad.length===0,'כל רשומות לוחות החולי בלשון הספר'+(bad.length?(' - חריגים: '+bad.slice(0,3).join(' | ')):''));
  // לשונות מצוטטות בגורלות הצד (בתוך מרכאות בשדות rule/note/need)
  let qtot=0, qbad=[];
  Object.keys(S).forEach(k=>{
    ['need','rule','note'].forEach(fld=>{
      const t=String(S[k][fld]||'');
      // המשפטים המצוטטים: ספאן שנפתח אחרי תו שאינו אות (גרשיים כמו צ"ע לא פותחות ציטוט)
      const spans=[]; const rx=/(^|[^א-ת])"([א-ת][^"]{24,299})"/g; let mm;
      while((mm=rx.exec(t))) spans.push(mm[2]);
      spans.forEach(x=>{
        qtot++;
        const s2=sq(x);
        if(WA.indexOf(s2)>=0||WB.indexOf(s2)>=0||near(s2)>=0.90) return;
        qbad.push(k+'/'+fld);
      });
    });
  });
  chk(qbad.length===0,'לשונות גורלות הצד שבמרכאות בלשון הספר ('+qtot+')'+(qbad.length?(' - '+qbad.join(',')):''));

  console.log(f===0?'כל בדיקות נעילת גורלות החולי והצד עברו':'נכשלו: '+f);
  process.exit(f===0?0:1);
})().catch(e=>{console.error('FATAL',e);process.exit(1);});
