// שכבה 317: שלושה תיקוני עמוד בפסקי ספר המשפט שהוכחו בשני העדים
// אב ואבות 385->388, חלומות 459->458, שררה וגדולה 469->464
const {JSDOM}=require('jsdom');const fs=require('fs');
const dom=new JSDOM(fs.readFileSync('/home/claude/goralot_v24.html','utf8'),
  {runScripts:'dangerously',pretendToBeVisual:true,url:'https://x.local/'});
const w=dom.window; w.alert=()=>{}; w.print=()=>{};
const sq=t=>String(t).replace(/[֑-ׇ]/g,'').replace(/[^א-ת0-9]/g,'');
(async()=>{
  await new Promise(r=>setTimeout(r,3000));
  let f=0;
  const chk=(ok,m)=>{console.log((ok?'  OK ':'  !! ')+m);if(!ok)f++;};
  chk(w.eval('APP_BUILD_INFO.layer')>=317,'APP_BUILD_INFO.layer >= 317');

  const M=JSON.parse(w.eval("JSON.stringify(MISHPAT_RULINGS.filter(r=>['אב ואבות','חלומות','שררה וגדולה ושלטנות'].includes(r.topic)).map(r=>({topic:r.topic,house:r.house,pg:r.pg})))"));
  const want={'אב ואבות':[4,388],'חלומות':[9,458],'שררה וגדולה ושלטנות':[10,464]};
  chk(M.length===3,'שלוש הרשומות נמצאו');
  M.forEach(r=>{
    const [h,p]=want[r.topic]||[0,0];
    chk(r.house===h&&r.pg===p,r.topic+' -> בית '+h+' עמ׳ '+p+' (בפועל: '+r.house+'/'+r.pg+')');
  });

  // ראיות הדפוס: הלשון עומדת בעמוד המתוקן באחד משני העדים
  const strip=t=>t.replace(/===== עמ׳ \d+ =====/g,'');
  const raw=fs.readFileSync('/home/claude/srcs/netiv_or_haganuz_v2.txt','utf8');
  const pages={}; const parts=raw.split(/===== עמ׳ (\d+) =====/);
  for(let i=1;i<parts.length-1;i+=2) pages[+parts[i]]=parts[i+1];
  const WB=sq(fs.readFileSync('/home/claude/srcs/netiv_or_haganuz_doc.txt','utf8').replace(/אור הגנוז [AB] \d+ [AB]/g,''));
  const ev=[[388,'וכל דיני אב ואבות'],[458,'השואל על החלום ראה הבית הט'],[464,'ואולם שררה או גדולה אם ישיגינה']];
  ev.forEach(([p,phr])=>{
    const inPage=sq(pages[p]||'').indexOf(sq(phr))>=0;
    const inDoc=WB.indexOf(sq(phr))>=0;
    chk(inPage,'"'+phr+'" עומד בעמ׳ '+p+' בעד v2');
    chk(inDoc,'"'+phr+'" עומד גם בעד הפרויקט');
  });

  // אין רגרסיה: ספירת הרשומות ותקינות האודיטים
  chk(w.eval('MISHPAT_RULINGS.length')===104,'104 רשומות ספר המשפט');
  const aud=w.eval('typeof runAllAudits285==="function"?runAllAudits285():"אין"');
  chk(String(aud).indexOf('נכשל')<0,'runAllAudits285 ירוק');

  console.log(f===0?'כל בדיקות שכבה 317 עברו':'נכשלו: '+f);
  process.exit(f===0?0:1);
})().catch(e=>{console.error('FATAL',e);process.exit(1);});
