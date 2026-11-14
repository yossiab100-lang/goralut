// שכבה 326: שש תחנות מסעות נוספות כלשון הדפוס (תצלומי עמ' ח-יד)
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
  chk(w.eval('APP_BUILD_INFO.layer')>=326,'layer >= 326');
  const RAW=fs.readFileSync('/home/claude/srcs/yalkut_goralot_ocr.txt','utf8');
  const OCR=sq(RAW), OCRF=fold(RAW);
  const M=JSON.parse(w.eval('JSON.stringify(MASAOT)'));
  const T=n=>(M.find(r=>r.n===n)||{}).txt||'';
  const both=(n,phr)=>{
    chk(sq(T(n)).indexOf(sq(phr))>=0,n+': הרשומה נושאת "'+phr.slice(0,30)+'"');
    chk(OCR.indexOf(sq(phr))>=0||OCRF.indexOf(fold(phr))>=0,n+': בדפוס');
  };
  both('מדבר סיני','הדבר אשר בלבך אתה מצפה');
  chk(sq(T('מדבר סיני')).indexOf(sq('המתן מעט ויבא לך התשועה'))>=0,'מדבר סיני: "ויבא לך התשועה" (אומת מתצלום עמ׳ ט)');
  both('מדבר סיני','זמן עכשיו המתן מעט ויבא');
  chk(sq(T('מדבר סיני')).indexOf(sq('עניינים ישנים לעורר אותם'))>=0,'מדבר סיני: "עניינים ישנים לעורר אותם" (אומת מתצלום עמ׳ ט)');
  both('פי החירות','כי הכעס הוא סבב עליך כמה רעות');
  both('פי החירות','הרחק ממנו ואז תצליח');
  both('אלימה','או מנסה הגורל ומרגל אותו');
  both('אלימה','עבירה גדולה ונעשית לך כהיתר');
  chk(T('אלימה').indexOf('גדולה עבירה')<0,'אלימה: סדר "עבירה גדולה" כדפוס');
  both('הרי העברים','שיצא מתחת ידך');
  chk(T('הרי העברים').indexOf('ע"ע')>=0&&T('הרי העברים').indexOf('ד"א')>=0,'הרי העברים: קיצורי הדפוס ע"ע/ד"א נשמרו');
  both('לבנה','בשאלה הלזו יבא לך שמחה רבה ושמועה טובה');
  both('דיבון גד','אם כלכלת במשפט דבריך');
  chk(sq(T('דיבון גד')).indexOf(sq('והמחשבה שיש בלבך'))>=0&&sq(T('דיבון גד')).indexOf(sq('בקרב ימים תצא לאור'))>=0,'דיבון גד: המשפט שחסר הוחזר');
  chk(T('דיבון גד').indexOf('במזלך')>=0&&T('דיבון גד').indexOf('במולך')<0,'דיבון גד: במזלך (תצלום עמ׳ יד)');
  chk(T('דיבון גד').indexOf('ובות')>=0,'דיבון גד: "ובות" נשאר כלשון הדפוס (פגם דפוס מתועד)');
  const aud=w.eval('typeof runAllAudits285==="function"?runAllAudits285():"אין"');
  chk(String(aud).indexOf('נכשל')<0,'runAllAudits285 ירוק');
  console.log(f===0?'כל בדיקות שכבה 326 עברו':'נכשלו: '+f);
  process.exit(f===0?0:1);
})().catch(e=>{console.error('FATAL',e);process.exit(1);});
