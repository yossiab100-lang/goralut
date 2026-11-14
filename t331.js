// שכבה 327: חמש תחנות - תיקוני הסיום של מעבר המסעות (תצלומי עמ' יב-יג + OCR)
const {JSDOM}=require('jsdom');const fs=require('fs');
const dom=new JSDOM(fs.readFileSync('/home/claude/goralot_v24.html','utf8'),
  {runScripts:'dangerously',pretendToBeVisual:true,url:'https://x.local/'});
const w=dom.window; w.alert=()=>{}; w.print=()=>{};
const sq=t=>String(t).replace(/[֑-ׇ]/g,'').replace(/[^א-ת]/g,'');
(async()=>{
  await new Promise(r=>setTimeout(r,3000));
  let f=0;
  const chk=(ok,m)=>{console.log((ok?'  OK ':'  !! ')+m);if(!ok)f++;};
  chk(w.eval('APP_BUILD_INFO.layer')>=327,'layer >= 327');
  const OCR=sq(fs.readFileSync('/home/claude/srcs/yalkut_goralot_ocr.txt','utf8'));
  const M=JSON.parse(w.eval('JSON.stringify(MASAOT)'));
  const T=n=>(M.find(r=>r.n===n)||{}).txt||'';
  chk(T('מרה').indexOf('במצות התפלין')>=0&&T('מרה').indexOf('התפילין')<0,'מרה: התפלין כדפוס');
  chk(OCR.indexOf(sq('הזהר במצות התפלין'))>=0,'ובדפוס: התפלין');
  chk(sq(T('מתקה')).indexOf(sq('ולא יצא לאור מחשבתך אשר אתה בוטח בה'))>=0,'מתקה: המשפט שנחתך בתפר הוחזר');
  chk(OCR.indexOf(sq('מחשבתך אשר אתה בוטח בה'))>=0,'ובדפוס (עמ׳ יב)');
  chk(T('מתקה').indexOf('והצנע לכת')>=0,'מתקה: והצנע כדפוס');
  chk(T('קדש').indexOf('וחשוב אחרית דבר מראשיתו')>=0,'קדש: אחרית דבר כדפוס');
  chk(OCR.indexOf(sq('וחשוב אחרית דבר מראשיתו'))>=0,'ובדפוס');
  chk(T('צלמונה').indexOf('ומכבדם אותך')>=0&&T('צלמונה').indexOf('ומכבדים')<0,'צלמונה: ומכבדם (תצלום עמ׳ יג)');
  chk(T('צלמונה').indexOf('אם אתה פקח תשיגהו')>=0,'צלמונה: אם אתה פקח (תצלום)');
  chk(T('צלמונה').indexOf('על כל שום')<0,'צלמונה: "כל" המיותרת ירדה');
  chk(T('בני יעקן').indexOf('הנה לך')<0,'בני יעקן: הזנב חסר-העד ירד');
  chk(OCR.indexOf(sq('או תחפש הטוב בעסקך'))>=0,'בני יעקן: הסיום כדפוס');
  const aud=w.eval('typeof runAllAudits285==="function"?runAllAudits285():"אין"');
  chk(String(aud).indexOf('נכשל')<0,'runAllAudits285 ירוק');
  console.log(f===0?'כל בדיקות שכבה 327 עברו':'נכשלו: '+f);
  process.exit(f===0?0:1);
})().catch(e=>{console.error('FATAL',e);process.exit(1);});
