// שכבה 313: לוח ניקוד הצורות נעול למקור - כל ציטוט וכל נימוק נמצאים
// בפרק 30 של בר מאיר (srcs/astro_goral.txt) בהתאמת אותיות מלאה.
const {JSDOM}=require('jsdom');const fs=require('fs');
const dom=new JSDOM(fs.readFileSync('/home/claude/goralot_v24.html','utf8'),
  {runScripts:'dangerously',pretendToBeVisual:true,url:'https://x.local/'});
const w=dom.window; w.alert=()=>{}; w.print=()=>{};
const squash=t=>String(t).replace(/[֑-ׇ]/g,'').replace(/[^א-ת0-9]/g,'');
(async()=>{
  await new Promise(r=>setTimeout(r,3000));
  let f=0;
  const chk=(ok,m)=>{console.log((ok?'  OK ':'  !! ')+m);if(!ok)f++;};

  chk(w.eval('APP_BUILD_INFO.layer')>=313,'APP_BUILD_INFO.layer >= 313');

  const src=fs.readFileSync('/home/claude/srcs/astro_goral.txt','utf8');
  const i0=src.indexOf('פרק 30 – ניקוד.'), i1=src.indexOf('פרק 31');
  chk(i0>0&&i1>i0,'פרק 30 בארכיון בר מאיר ('+(i1-i0)+' תווים)');
  const NS=squash(src.slice(i0,i1));

  const D=JSON.parse(w.eval('JSON.stringify(FIG_NIKUD)'));
  chk(Object.keys(D).length===16,'16 תאי ניקוד');
  // התקן: כל משפט אות-באות מן הפרק; תפרים מותרים רק בגבול משפט (./;) או ב"..."
  let bad=[], sents=0;
  Object.keys(D).forEach(b=>{
    ['q','why'].forEach(fl=>{
      String(D[b][fl]).split(/\.\.\.|[.;]/).forEach(frag=>{
        let s2=squash(frag);
        if(s2.length<=8) return;
        sents++;
        // וריאנט תעתיק מתועד יחיד בעמ' 130: הדפוס "נקודות" נחלץ "נקודת"
        const hit=NS.indexOf(s2)>=0 || NS.indexOf(s2.replace(/יש7נקודות/,'יש7נקודת'))>=0;
        if(!hit) bad.push(D[b].n+'/'+fl+': '+frag.slice(0,40));
      });
    });
  });
  chk(bad.length===0,'כל '+sents+' המשפטים בציטוטים ובנימוקים הם לשון הפרק, אות באות'+(bad.length?(' - חריגים: '+bad.slice(0,3).join(' | ')):''));

  chk(/עמ׳ 120-131/.test(w.eval('NIKUD_SRC'))&&/לוח הסיכום/.test(w.eval('NIKUD_SRC')),
    'המקור נוקב 120-131 ומתעד את לוח הסיכום החסר');
  const na=JSON.parse(w.eval('JSON.stringify(nikudAudit())'));
  chk(na.ok===true,'nikudAudit (התפלגות 1-4-6-4-1 ומנייני הנקודות): '+String(na.verdict||'').slice(0,60));
  const ra=w.eval('runAllAudits285()');
  chk(ra.ok===true,'כל האודיטים הרשומים ירוקים');

  console.log(f===0?'כל בדיקות שכבה 313 עברו':'נכשלו: '+f);
  process.exit(f===0?0:1);
})().catch(e=>{console.error('FATAL',e);process.exit(1);});
